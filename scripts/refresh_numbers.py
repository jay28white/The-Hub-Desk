#!/usr/bin/env python3
"""Refreshes the NUMBERS in data.js from FRED and the CFTC. Never writes text summaries.
Any source that fails is skipped and the old values stay. Only data.js is changed."""
import json, sys, urllib.request, urllib.parse, datetime

def get(url, tries=2, timeout=20):
    last = None
    for _ in range(tries):
        try:
            r = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (hub-desk-refresh)"})
            return urllib.request.urlopen(r, timeout=timeout).read().decode()
        except Exception as e:
            last = e
    raise last

def fred(sid, start):
    out = {}
    for line in get("https://fred.stlouisfed.org/graph/fredgraph.csv?id=%s&cosd=%s" % (sid, start)).splitlines()[1:]:
        p = line.split(",")
        if len(p) == 2 and p[1].strip() not in ("", "."):
            out[p[0]] = float(p[1])
    return out

def treasury(kind, year):
    """US Treasury daily CSV. kind: daily_treasury_yield_curve or daily_treasury_real_yield_curve. Returns {iso: 10yr}."""
    import csv, io
    url = ("https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/%d/all"
           "?type=%s&field_tdr_date_value=%d&page&_format=csv" % (year, kind, year))
    rows = list(csv.reader(io.StringIO(get(url))))
    hdr = [h.strip().upper() for h in rows[0]]
    col = hdr.index("10 YR")
    out = {}
    for r in rows[1:]:
        try:
            m, d, y = r[0].split("/")
            if r[col].strip():
                out["%s-%s-%s" % (y, m, d)] = float(r[col])
        except Exception:
            pass
    return out

def load(path):
    t = open(path).read()
    i = t.index("window.DATA=") + 12
    j = t.index(";\nDATA.cal=")
    return t[:i], json.loads(t[i:j]), t[j + 2:]

def label(d):  # '2026-12-04' -> '12/4'
    return "%d/%d" % (int(d[5:7]), int(d[8:]))

def update_series(D, log):
    S = D["series"]
    start = S["dates"][max(0, len(S["dates"]) - 15)]
    data = {}
    for key, sid in (("y10", "DGS10"), ("real10", "DFII10"), ("usd", "DTWEXBGS")):
        try:
            data[key] = fred(sid, start)
        except Exception as e:
            log.append("FRED %s unavailable (%s)" % (sid, e))
            if key in ("y10", "real10"):
                try:
                    yr = datetime.date.today().year
                    data[key] = treasury("daily_treasury_yield_curve" if key == "y10" else "daily_treasury_real_yield_curve", yr)
                    log.append("used US Treasury file for %s" % key)
                except Exception as e2:
                    log.append("Treasury %s failed: %s" % (key, e2))
    if "y10" not in data:
        return False
    sn = D["snap"]
    for d in sorted(data["y10"]):
        if d not in S["dates"] and d > S["dates"][-1]:
            S["dates"].append(d); S["y10"].append(None); S["real10"].append(None); S["usd"].append(None)
            sn["dates"].append(label(d)); sn["y10"].append(None); sn["real10"].append(None)
    for k, d in enumerate(S["dates"]):
        for key in ("y10", "real10", "usd"):
            if key in data and d in data[key]:
                S[key][k] = data[key][d]
                if key != "usd" and label(d) in sn["dates"]:
                    sn[key][sn["dates"].index(label(d))] = data[key][d]
    S["dates"], S["y10"], S["real10"], S["usd"] = [x[-200:] for x in (S["dates"], S["y10"], S["real10"], S["usd"])]
    log.append("series now ends %s" % S["dates"][-1])
    return True

def update_cot(D, rest, log):
    q = {"cftc_contract_market_code": "088691", "$order": "report_date_as_yyyy_mm_dd DESC", "$limit": "2"}
    rows = json.loads(get("https://publicreporting.cftc.gov/resource/72hh-3qpy.json?" + urllib.parse.urlencode(q)))
    r = rows[0]
    date = r["report_date_as_yyyy_mm_dd"][:10]
    L = rest.split("\n")
    for n, l in enumerate(L):
        if l.startswith("DATA.cotgold="):
            cot = json.loads(l[len("DATA.cotgold="):-1])
            if date <= cot["date"]:
                log.append("COT already current (%s)" % cot["date"]); return
            f = lambda k: int(float(r[k]))
            pos = [f("prod_merc_positions_long"), f("prod_merc_positions_short"), f("swap_positions_long_all"),
                   f("swap__positions_short_all"), f("swap__positions_spread_all"), f("m_money_positions_long_all"),
                   f("m_money_positions_short_all"), f("m_money_positions_spread"), f("other_rept_positions_long"),
                   f("other_rept_positions_short"), f("other_rept_positions_spread")]
            old = cot["pos"]
            cot.update(date=date, oi=f("open_interest_all"), pos=pos, chg=[a - b for a, b in zip(pos, old)],
                       pct=[round(100.0 * a / f("open_interest_all"), 1) for a in pos], total=f("traders_tot_all"))
            L[n] = "DATA.cotgold=" + json.dumps(cot, separators=(",", ":")) + ";"
            ml, ms = pos[5], pos[6]
            D["mm"] = None  # placeholder, real mm lives in a separate line
            for m, l2 in enumerate(L):
                if l2.startswith("DATA.mm="):
                    mm = json.loads(l2[len("DATA.mm="):-1])
                    if mm[0][0] != date:
                        mm.insert(0, [date, ml - ms, ml, ms])
                    L[m] = "DATA.mm=" + json.dumps(mm, separators=(",", ":")) + ";"
            log.append("COT updated to %s" % date)
            break
    return "\n".join(L)

def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "data.js"
    head, D, rest = load(path)
    mm_keep = D.get("mm")
    log = []
    ok = False
    try:
        ok = update_series(D, log) or ok
    except Exception as e:
        log.append("series failed: %s" % e)
    try:
        r2 = update_cot(D, rest, log)
        if r2:
            rest = r2; ok = True
    except Exception as e:
        log.append("COT failed: %s" % e)
    D["mm"] = mm_keep if mm_keep is not None else D.get("mm")
    if D.get("mm") is None:
        D.pop("mm", None)
    if ok:
        now = datetime.datetime.utcnow().replace(microsecond=0)
        D["snap"]["autoISO"] = now.isoformat() + "Z"
        open(path, "w").write(head + json.dumps(D, separators=(",", ":"), ensure_ascii=False) + ";\n" + rest)
    print("\n".join(log) or "nothing to do")
    if any("failed" in l for l in log):
        sys.exit(1)  # make a broken source visible as a red cross

main()
