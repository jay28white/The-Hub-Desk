/* "The 7 papers before the open" guide for gold: summary page + cartoon guide with diagrams.
   Based on a free report by Nathan Banks (tradewithbanks.com), rewritten in my own words and pointed at gold.
   The author's figures are labelled as his. Everything marked "your data" is drawn from data.js. */
(function(){
var INK="#2b2a33",G="#1d9e75",R="#d6453d",O="#d49a2a",B="#378add",P="#7f77dd",GOLD="#f2c94c",GREY="#9fb0bf",PALE="#e3e9ee",N=0;
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function T(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||"middle")+'" font-size="'+(o.s||12)+'" font-weight="'+(o.w||700)+'" fill="'+(o.c||INK)+'"'+(o.i?' font-style="italic"':"")+'>'+s+'</text>'}
function Rc(x,y,w,h,f,rx){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||0)+'" fill="'+f+'" stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"/>'}
function Ar(x1,y1,x2,y2,col){var id="gm"+(++N);return '<defs><marker id="'+id+'" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L9 5L1 9Z" fill="'+col+'"/></marker></defs><line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="4" stroke-linecap="round" marker-end="url(#'+id+')"/>'}
function Cl(cx,cy,r,hr,mn){var a=hr*Math.PI/6-Math.PI/2,b=mn*Math.PI/30-Math.PI/2;return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#fff" stroke="'+INK+'" stroke-width="2.5"/><line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+r*.5*Math.cos(a)).toFixed(1)+'" y2="'+(cy+r*.5*Math.sin(a)).toFixed(1)+'" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/><line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+r*.78*Math.cos(b)).toFixed(1)+'" y2="'+(cy+r*.78*Math.sin(b)).toFixed(1)+'" stroke="'+INK+'" stroke-width="2" stroke-linecap="round"/>'}
function Svg(h,label,inner){return '<div class="rfy cart"><svg viewBox="0 0 480 '+h+'" role="img" aria-label="'+esc(label)+'">'+inner+'</svg></div>'}
function fmtY(iso){var m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],d=new Date(iso+"T00:00:00Z");return d.getUTCDate()+" "+m[d.getUTCMonth()]+" "+String(d.getUTCFullYear()).slice(2)}
function fmtD(iso){var m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],d=new Date(iso+"T00:00:00Z");return d.getUTCDate()+" "+m[d.getUTCMonth()]}
function fN(n){return Math.round(n).toLocaleString("en-US")}
function guy(x,y,c){return '<circle cx="'+x+'" cy="'+(y-16)+'" r="5" fill="'+c+'" stroke="'+INK+'" stroke-width="2"/><path d="M'+x+' '+(y-11)+'v14M'+(x-6)+' '+(y-5)+'h12M'+x+' '+(y+3)+'l-5 9M'+x+' '+(y+3)+'l5 9" fill="none" stroke="'+INK+'" stroke-width="2.2" stroke-linecap="round"/>'}
/* small line chart: returns svg string; vals null are skipped */
function line(x,y,w,h,vals,col,o){o=o||{};var v=vals.filter(function(a){return a!=null});if(v.length<2)return "";
  var lo=o.lo!=null?o.lo:Math.min.apply(0,v),hi=o.hi!=null?o.hi:Math.max.apply(0,v);if(hi===lo){hi+=1;lo-=1}
  var px=function(i){return x+w*i/(vals.length-1)},py=function(a){return y+h-(a-lo)/(hi-lo)*h},d="",last=null,first=true;
  vals.forEach(function(a,i){if(a==null)return;d+=(first?"M":"L")+px(i).toFixed(1)+" "+py(a).toFixed(1);first=false;last=[px(i),py(a),a]});
  var s='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  if(last)s+='<circle cx="'+last[0].toFixed(1)+'" cy="'+last[1].toFixed(1)+'" r="4.5" fill="'+col+'" stroke="'+INK+'" stroke-width="1.5"/>'+T((last[0]-6).toFixed(1),(last[1]-9).toFixed(1),o.fmt?o.fmt(last[2]):last[2],{a:"end",s:11,c:col});
  return {svg:s,px:px,py:py,lo:lo,hi:hi}}
function axisBox(x,y,w,h,lo,hi,fmt){return '<line x1="'+x+'" y1="'+(y+h)+'" x2="'+(x+w)+'" y2="'+(y+h)+'" stroke="'+GREY+'" stroke-width="1.5"/><line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y+h)+'" stroke="'+GREY+'" stroke-width="1.5"/>'+T(x-4,y+4,fmt(hi),{a:"end",s:9.5,w:600,c:"#666"})+T(x-4,y+h+3,fmt(lo),{a:"end",s:9.5,w:600,c:"#666"})}
var D=function(){return window.DATA||{}};

/* ---------------- cartoons ---------------- */
function cartoon1(){var f=D().fedvote,rg=f&&f.range?f.range[0].toFixed(2)+"-"+f.range[1].toFixed(2)+"%":"the Fed rate",s="";
  s+=Rc(18,168,150,30,"#9fb0bf",3)+T(93,188,"Fed rate "+rg,{s:11});
  s+=Rc(30,138,126,30,"#d49a2a",3)+T(93,158,"Car loan",{s:11})+Rc(24,108,138,30,"#e08a5a",3)+T(93,128,"Credit card",{s:11})+Rc(32,78,122,30,"#c85a54",3)+T(93,98,"New mortgage",{s:11});
  s+=Ar(190,190,190,64,R)+T(204,112,"raise the",{a:"start",s:10.5})+T(204,125,"bottom brick:",{a:"start",s:10.5})+T(204,138,"all go up",{a:"start",s:10.5});
  s+=T(93,52,"The rent on money",{s:13});
  s+=Cl(318,52,22,10,10)+T(318,92,"Credit card",{s:11})+T(318,105,"floats: fast",{s:10,w:600})+Cl(424,52,22,3,0)+T(424,92,"Fixed mortgage",{s:11})+T(424,105,"new loans only",{s:10,w:600});
  var hs=[10,20,30,40],nm=["few","several","many","most"];
  s+=T(372,128,"The minutes count votes in words,",{s:10.5})+T(372,141,"always in this order",{s:10.5,w:600});
  hs.forEach(function(h,i){s+=Rc(288+i*46,206-h,34,h,i<2?PALE:GOLD,2)+T(305+i*46,220,nm[i],{s:10,w:600})});
  return Svg(228,"The Fed rate is the bottom brick of a stack of loan rates",s)}
function cartoon2(){var y=D().series,y10="10-yr yield",s="";
  if(y){var i=y.y10.length-1;while(i>0&&y.y10[i]==null)i--;y10=y.y10[i].toFixed(2)+"%"}
  var xs=[56,168,288,410];
  s+='<g stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"><path d="M22 84L56 58L90 84Z" fill="#c3cfda"/><rect x="28" y="84" width="56" height="44" fill="#e3e9ee"/><rect x="40" y="96" width="10" height="32" fill="'+GREY+'"/><rect x="62" y="96" width="10" height="32" fill="'+GREY+'"/></g>';
  s+=T(56,148,"Big lenders",{s:11})+T(56,161,"want a raise",{s:10,w:600});
  s+='<g stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"><rect x="136" y="58" width="64" height="74" fill="#fff"/></g>'+T(168,80,"10-yr",{s:11})+T(168,106,y10,{s:17,c:O})+'<path d="M146 116h44M146 122h44" stroke="'+GREY+'" stroke-width="2"/>'+T(168,148,"Treasury page",{s:11})+T(168,161,"about 3:30 pm NY",{s:10,w:600});
  s+='<g stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"><rect x="256" y="72" width="64" height="48" rx="4" fill="#faeeda"/><rect x="268" y="84" width="40" height="22" fill="#fff"/></g>'+T(288,100,"RATE",{s:11})+T(288,148,"Mortgage desk",{s:11})+T(288,161,"sets tomorrow's rate",{s:10,w:600});
  s+='<g stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"><path d="M376 84L410 56L444 84Z" fill="#c85a54"/><rect x="382" y="84" width="56" height="44" fill="#f4f1e8"/><rect x="402" y="104" width="16" height="24" fill="'+GREY+'"/></g>'+T(410,148,"Your closing",{s:11})+T(410,161,"papers",{s:11});
  s+=Ar(94,100,132,100,O)+Ar(204,100,252,100,O)+Ar(324,100,372,100,O);
  s+=T(240,20,"The Fed does not set your mortgage rate. The lenders do.",{s:12})+T(240,190,"Gold lens: a higher yield after inflation pays you to avoid gold",{s:11,w:600,i:1});
  return Svg(205,"Lenders push the 10-year yield on the Treasury page, mortgage desks follow",s)}
function cartoon3(){var s="";
  s+='<path d="M20 150 q40 -10 80 0 t80 0 t80 0 t80 0 t80 0 t60 0V200H20Z" fill="#cfe3f4" stroke="'+INK+'" stroke-width="2.5"/>';
  s+='<g transform="rotate(11 130 142)"><path d="M50 132h160l-20 26H70Z" fill="#c85a54" stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"/>'+guy(150,120,GOLD)+guy(170,120,GOLD)+guy(190,122,GOLD)+guy(130,120,GOLD)+'</g>';
  s+=T(130,186,"Everyone on one side",{s:12,c:"#fff"});
  s+='<path d="M290 44q-14 0-14-12a16 14 0 0 1 28-6 18 15 0 0 1 36 4q16 2 12 14z" fill="#fff" stroke="'+INK+'" stroke-width="2.5"/>'+T(312,40,"news?",{s:11})+T(380,66,"The count never says when",{s:10.5})+T(380,79,"the weather turns",{s:10.5});
  s+=Rc(290,100,84,44,"#e3e9ee",3)+T(332,120,"Big funds",{s:11})+T(332,135,"column 1",{s:9.5,w:600})+Rc(384,100,84,44,"#faeeda",3)+T(426,120,"Small accts",{s:11})+T(426,135,"column 2",{s:9.5,w:600});
  s+=T(380,166,"Posted Fridays 3:30 pm NY",{s:10.5})+T(380,180,"(Sat 4:30 am Perth)",{s:10.5,w:600})+T(380,194,"positions as of Tuesday",{s:10.5,w:600});
  return Svg(210,"A boat with everyone on one side: the headcount shows crowded positions",s)}
function cartoon4(){var s="";
  s+='<g stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="62" cy="52" rx="34" ry="9" fill="#8a5a2b"/><rect x="28" y="52" width="68" height="86" fill="#a06a35"/><ellipse cx="62" cy="138" rx="34" ry="9" fill="#a06a35"/><path d="M28 76q34 10 68 0M28 112q34 10 68 0" fill="none"/></g>'+T(62,100,"42 gal",{s:13,c:"#fff"})+T(62,166,"1 barrel",{s:11});
  s+=T(220,70,"$10 on a barrel",{s:12})+T(220,86,"= about 24 cents",{s:12})+T(220,102,"on a gallon",{s:12})+Ar(150,114,300,114,O)+T(225,134,"2-3 weeks to the pump",{s:10.5,w:600});
  s+='<g stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"><rect x="330" y="60" width="46" height="78" rx="5" fill="#d6453d"/><rect x="338" y="70" width="30" height="18" fill="#fff"/><path d="M376 76h18v38" fill="none"/></g>'+T(353,166,"Pump",{s:11});
  s+=Rc(406,70,62,44,"#fff",3)+T(437,88,"Headline",{s:10.5})+T(437,102,"vs count",{s:10.5})+T(437,138,"Count wins",{s:11,c:G});
  s+=T(240,20,"Wednesday 10:30 am NY (11:30 pm Perth): how full are the tanks?",{s:12})+T(240,194,"Gold lens: oil feeds inflation worries, which feed yields, which feed gold",{s:11,w:600,i:1});
  return Svg(208,"A barrel equals 42 gallons, ten dollars a barrel is about 24 cents a gallon",s)}
function cartoon5(){var s="",x0=40,y0=110,w=400;
  s+='<line x1="'+x0+'" y1="'+y0+'" x2="'+(x0+w)+'" y2="'+y0+'" stroke="'+GREY+'" stroke-width="1.5" stroke-dasharray="4 4"/>';
  s+='<path d="M'+x0+' '+y0+'H150L158 58L172 58C230 58 270 100 330 108S400 110 '+(x0+w)+' 110" fill="none" stroke="'+B+'" stroke-width="3.5" stroke-linejoin="round"/>';
  s+=Cl(46,40,16,8,30);
  s+=T(146,40,"1st move:",{a:"end",s:10.5,c:O})+T(146,53,"machines,",{a:"end",s:10.5,c:O})+T(146,66,"in a blink",{a:"end",s:10.5,c:O});
  s+=T(340,50,"2nd move: humans read",{s:10.5,c:P})+T(340,63,"revisions, wages, error bar",{s:10.5,c:P});
  s+=T(x0+10,132,"8:30 am",{a:"start",s:10,w:600})+T(x0+190,132,"11:00 am",{s:10,w:600})+T(x0+w,132,"afternoon",{a:"end",s:10,w:600});
  s+=T(240,160,"The first move is on your phone. The second move is found at lunch.",{s:11.5})+T(240,176,"Schematic only: it shows the pattern, not a real day",{s:10,w:500,i:1});
  s+=T(300,20,"9:30 pm Perth is the big one: jobs, inflation, growth",{s:12});
  return Svg(190,"After an 8:30 release, the first move often fades by the afternoon",s)}
function cartoon6(){var s="";
  s+='<line x1="76" y1="46" x2="76" y2="178" stroke="'+INK+'" stroke-width="3"/><rect x="58" y="86" width="36" height="62" fill="'+G+'" stroke="'+INK+'" stroke-width="2.5"/>';
  s+='<line x1="44" y1="120" x2="260" y2="120" stroke="'+R+'" stroke-width="3" stroke-dasharray="7 5"/>'+T(110,112,"SETTLE: money is graded here",{a:"start",s:12,c:R});
  s+=T(106,56,"day's high (news shows)",{a:"start",s:10.5})+T(106,170,"the last trade can sit anywhere",{a:"start",s:10.5,w:600});
  s+=Rc(300,46,170,40,"#fff",3)+T(385,63,"Quarter end:",{s:11})+T(385,78,"pensions rebalance by rule",{s:10,w:600});
  s+='<g transform="rotate(-6 385 148)"><path d="M315 148h140" stroke="'+INK+'" stroke-width="4"/></g><path d="M385 148l-14 22h28z" fill="'+GREY+'" stroke="'+INK+'" stroke-width="2.5"/>'+T(335,136,"stocks: sell",{s:10.5,c:R})+T(440,128,"bonds: buy",{s:10.5,c:G});
  s+=T(240,20,"The official closing price, not the last flash on your phone",{s:12})+T(240,196,"Gold lens: watch month-end and year-end (31 Dec), when rules can force flows into the close",{s:10.5,w:600,i:1});
  return Svg(208,"The settle is the price money is graded on; quarter-end flows can distort the close",s)}
function cartoon7(){var s="";
  s+='<g stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"><path d="M190 70L240 40L290 70Z" fill="#c3cfda"/><rect x="198" y="70" width="84" height="64" fill="#e3e9ee"/><rect x="226" y="98" width="28" height="36" fill="'+GREY+'"/></g>'+T(240,152,"The bank",{s:11});
  s+=Rc(34,92,100,8,"#d49a2a",2)+T(84,84,"You earn on savings",{s:10.5})+Ar(138,96,194,96,O);
  s+=Rc(346,86,100,20,"#c85a54",2)+T(396,78,"You pay on loans",{s:10.5})+Ar(342,96,290,96,R);
  s+=T(84,120,"thin: small rate",{s:10,w:600})+T(396,124,"wide: bigger rate",{s:10,w:600});
  s+='<path d="M60 168h360" stroke="'+GREY+'" stroke-width="3"/>'+'<circle cx="60" cy="168" r="6" fill="'+B+'" stroke="'+INK+'" stroke-width="2"/><circle cx="420" cy="168" r="6" fill="'+G+'" stroke="'+INK+'" stroke-width="2"/>'+T(60,190,"6:45 am",{s:10.5})+T(60,203,"filing out",{s:10,w:600})+T(420,190,"9:30 am",{s:10.5})+T(420,203,"market opens",{s:10,w:600})+T(240,188,"2 h 45 min of free reading",{s:11.5,c:P});
  s+=T(240,20,"The gap between the two rates is the bank's profit",{s:12});
  return Svg(214,"Banks file results before the market opens and report the gap between what they pay and charge",s)}

/* ---------------- data panels ("your data") ---------------- */
function data1(){var F=D().fed;if(!F||F.length<2)return "";
  var n=F.length,rows=F.slice(-8),lo=Math.min.apply(0,rows.map(function(r){return r[1]}))-.25,hi=Math.max.apply(0,rows.map(function(r){return r[1]}))+.25,x=54,y=34,w=396,h=90,s="";
  var px=function(i){return x+w*i/(rows.length)},py=function(v){return y+h-(v-lo)/(hi-lo)*h};
  s+=axisBox(x,y,w,h,lo,hi,function(v){return v.toFixed(2)+"%"});
  var d="M"+px(0)+" "+py(rows[0][1]);rows.forEach(function(r,i){d+="H"+px(i+1)+(i<rows.length-1?"V"+py(rows[i+1][1]):"")});
  s+='<path d="'+d+'" fill="none" stroke="'+P+'" stroke-width="3.5" stroke-linejoin="round"/>';
  rows.forEach(function(r,i){s+='<circle cx="'+px(i)+'" cy="'+py(r[1])+'" r="4" fill="'+P+'" stroke="'+INK+'" stroke-width="1.5"/>'+T(px(i)+(i?0:14),y+h+16,fmtY(r[0]),{s:9.5,w:600})+T(px(i)+(i?0:14),py(r[1])-9,r[1].toFixed(2),{s:9.5,c:P})});
  s+=T(240,20,"Your data: Fed upper limit, each change",{s:12})+T(240,y+h+34,"Higher steps squeeze gold; the next decision is the one to watch",{s:10.5,w:500,i:1});
  return Svg(190,"Fed target range upper limit over time",s)}
function data2(){var S=D().series;if(!S)return "";var m=45,a=[],b=[],dd=[];
  var st=Math.max(0,S.dates.length-m);for(var i=st;i<S.dates.length;i++){a.push(S.y10[i]);b.push(S.real10?S.real10[i]:null);dd.push(S.dates[i])}
  var all=a.concat(b).filter(function(v){return v!=null}),lo=Math.floor(Math.min.apply(0,all)*4)/4-.1,hi=Math.ceil(Math.max.apply(0,all)*4)/4+.1,x=54,y=34,w=396,h=100,s="";
  s+=axisBox(x,y,w,h,lo,hi,function(v){return v.toFixed(1)+"%"});
  var l1=line(x,y,w,h,a,O,{lo:lo,hi:hi,fmt:function(v){return v.toFixed(2)+"%"}}),l2=line(x,y,w,h,b,B,{lo:lo,hi:hi,fmt:function(v){return v.toFixed(2)+"%"}});
  if(l1)s+=l1.svg;if(l2)s+=l2.svg;
  s+=T(x,y+h+16,fmtD(dd[0]),{a:"start",s:9.5,w:600})+T(x+w,y+h+16,fmtD(dd[dd.length-1]),{a:"end",s:9.5,w:600});
  s+='<rect x="130" y="8" width="14" height="4" fill="'+O+'"/>'+T(148,14,"10-yr yield",{a:"start",s:10.5})+'<rect x="240" y="8" width="14" height="4" fill="'+B+'"/>'+T(258,14,"real yield (after inflation)",{a:"start",s:10.5});
  s+=T(240,y+h+34,"Your data: the real yield is the one gold cares about most",{s:10.5,w:500,i:1});
  return Svg(190,"10-year yield and real yield over the last weeks",s)}
function data3(){var M=D().mm;if(!M||M.length<2)return "";var r=M.slice(0,8).reverse(),mx=Math.max.apply(0,M.map(function(g){return g[1]})),hi=Math.max.apply(0,r.map(function(g){return g[1]})),x=54,y=34,w=396,h=96,s="",bw=w/r.length*.62;
  s+=axisBox(x,y,w,h,0,hi*1.1,function(v){return Math.round(v/1000)+"k"});
  r.forEach(function(g,i){var bh=g[1]/(hi*1.1)*h,bx=x+w*(i+.5)/r.length-bw/2,last=i===r.length-1;
    s+='<rect x="'+bx.toFixed(1)+'" y="'+(y+h-bh).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+bh.toFixed(1)+'" fill="'+(last?GOLD:PALE)+'" stroke="'+INK+'" stroke-width="2"/>'+T((bx+bw/2).toFixed(1),(y+h-bh-5).toFixed(1),(g[1]/1000).toFixed(0)+"k",{s:9.5,w:600})+T((bx+bw/2).toFixed(1),y+h+14,fmtD(g[0]),{s:9,w:600})});
  s+=T(240,20,"Your data: gold, net long held by funds (managed money)",{s:12})+T(240,y+h+32,"The more crowded one side gets, the more fuel for a sharp move if the news turns",{s:10.5,w:500,i:1});
  return Svg(184,"Gold managed money net long over the latest weeks",s)}
function data4(){var E=D().eia;if(!E||!E.hist||E.hist.length<3)return "";var H=E.hist.slice(-12),v=H.map(function(r){return r[1]}),x=54,y=34,w=396,h=96,s="";
  var lo=Math.floor(Math.min.apply(0,v)-3),hi=Math.ceil(Math.max.apply(0,v)+3);s+=axisBox(x,y,w,h,lo,hi,function(a){return a+"m"});
  var l=line(x,y,w,h,v,B,{lo:lo,hi:hi,fmt:function(a){return a.toFixed(1)+"m bbl"}});if(l)s+=l.svg;
  var ch=v[v.length-1]-v[v.length-2];
  s+=T(x,y+h+16,fmtD(H[0][0]),{a:"start",s:9.5,w:600})+T(x+w,y+h+16,fmtD(H[H.length-1][0]),{a:"end",s:9.5,w:600});
  s+=T(240,20,"Your data: US crude oil in storage, weekly",{s:12})+T(240,y+h+34,"Latest week "+(ch>=0?"+":"-")+Math.abs(ch).toFixed(1)+"m barrels: "+(ch>=0?"more oil arriving than leaving, which eases oil prices":"tanks drawing down, which supports oil prices"),{s:10.5,w:500,i:1});
  return Svg(190,"US crude oil stocks over the last 12 weeks",s)}
function data5(){var J=D().jobs;if(!J||J.payrolls==null)return "";var e=122000,p=J.payrolls,lo=Math.min(-250000,p-e-20000),hi=Math.max(250000,p+e+20000),x=30,w=420,y=70,s="";
  var px=function(v){return x+(v-lo)/(hi-lo)*w};
  s+='<line x1="'+x+'" y1="'+y+'" x2="'+(x+w)+'" y2="'+y+'" stroke="'+GREY+'" stroke-width="2"/><line x1="'+px(0)+'" y1="'+(y-22)+'" x2="'+px(0)+'" y2="'+(y+22)+'" stroke="'+INK+'" stroke-width="2" stroke-dasharray="3 3"/>'+T(px(0),y+38,"0",{s:10,w:600});
  s+='<rect x="'+px(p-e)+'" y="'+(y-12)+'" width="'+(px(p+e)-px(p-e))+'" height="24" rx="4" fill="'+GOLD+'" fill-opacity=".45" stroke="'+INK+'" stroke-width="2"/><circle cx="'+px(p)+'" cy="'+y+'" r="7" fill="'+(p<0?R:G)+'" stroke="'+INK+'" stroke-width="2"/>';
  s+=T(px(p),y-24,(p>=0?"+":"-")+fN(Math.abs(p))+" jobs ("+(J.month||"")+")",{s:11.5});
  s+=T(px(p-e),y+38,fN(p-e),{s:9.5,w:600})+T(px(p+e),y+38,"+"+fN(p+e),{s:9.5,w:600});
  s+=T(240,18,"Your data: the jobs print and its error bar",{s:12})+T(240,y+62,"Author's rule of thumb: about 122,000 either way, and revised twice later",{s:10.5,w:500,i:1})+T(240,y+78,"So treat the first number as a range, not a fact",{s:10.5,w:500,i:1});
  return Svg(170,"Latest jobs figure with an error band",s)}
function data6(){var g=D().gold;if(!g||g.length<4)return "";var rows=g.slice(-40),v=rows.map(function(r){return r[1]}),x=54,y=34,w=396,h=96,s="";
  var lo=Math.floor(Math.min.apply(0,v)/50)*50-20,hi=Math.ceil(Math.max.apply(0,v)/50)*50+20;s+=axisBox(x,y,w,h,lo,hi,function(a){return "$"+fN(a)});
  var l=line(x,y,w,h,v,O,{lo:lo,hi:hi,fmt:function(a){return "$"+fN(a)}});if(l)s+=l.svg;
  s+=T(x,y+h+16,fmtD(rows[0][0]),{a:"start",s:9.5,w:600})+T(x+w,y+h+16,fmtD(rows[rows.length-1][0]),{a:"end",s:9.5,w:600});
  s+=T(240,20,"Your data: gold levels reported in the news (not daily settles)",{s:12})+T(240,y+h+34,"Compare the day's flash with where gold actually settles: that is the number that counts",{s:10.5,w:500,i:1});
  return Svg(190,"Gold levels over the last readings",s)}
function data7(){var s="",x=90,bw=60;
  [["Bank A",13],["Bank B",14]].forEach(function(b,i){var bh=b[1]*5.6,bx=70+i*120;s+=Rc(bx,140-bh,bw,bh,i?GOLD:PALE,2)+T(bx+bw/2,132-bh,"+"+b[1]+"%",{s:12})+T(bx+bw/2,156,b[0],{s:10.5})});
  s+='<line x1="60" y1="140" x2="420" y2="140" stroke="'+GREY+'" stroke-width="2"/>'+T(330,70,"Interest earned on the",{a:"start",s:11})+T(330,84,"gap, year on year,",{a:"start",s:11})+T(330,98,"third quarter",{a:"start",s:11})+T(330,120,"The author's figures:",{a:"start",s:10,w:500,i:1})+T(330,133,"not checked by this site",{a:"start",s:10,w:500,i:1});
  s+=T(240,20,"What banks reported: the rent on money paid them",{s:12});
  return Svg(172,"Two banks reported net interest income up 13 and 14 percent",s)}

/* ---------------- chapters ---------------- */
var CH=[
 {n:1,t:"The rent on money",who:"The Fed, eight meetings a year",when:"2:00 pm NY on decision day (3:00 am Perth); the minutes land about three weeks later, also 2:00 pm NY",
  say:["The Fed sets the overnight rent banks pay each other. Every loan you can name (cards, cars, new mortgages) is stacked on that bottom brick, so one change moves the whole stack.","Two clocks run at once: floating rates (credit cards) react within a statement or two, while a fixed mortgage only changes for people who sign a new one.","The minutes of each meeting count how many members agreed using a fixed ladder of words: a few, several, many, most. A drift from one word to the next tells you votes moved.","The author's example: the 16 September hike passed 12 to 0, and the chair declined to say what comes next."],
  gold:"Watch the tone and the vote count, not only the decision. A hike with 'more to come' tends to lift the dollar and yields and push gold down; a hike that sounds finished tends to do the reverse.",
  sec:"Section 3 (Federal Reserve)",cart:cartoon1,dat:data1,up:"Hike is 'done' or votes soften",dn:"More hikes signalled"},
 {n:2,t:"The afternoon page that sets your mortgage",who:"US Treasury, daily",when:"About 3:30 pm NY every business day (4:30 am Perth)",
  say:["The government borrows by selling IOUs. Each afternoon the Treasury posts what it paid to borrow for two, ten and thirty years.","The ten-year figure is the base for mortgages. Mortgage desks read it and reset their rates, so the Fed is not the one who moves your mortgage on a given day: the lenders are.","The author's example: the ten-year reached 5.24% on 28 September and touched 5.34% on 1 October, and the 30-year mortgage average followed to 7.60%."],
  gold:"Gold pays no interest, so what matters is the yield after inflation (the real yield). When it rises, holding gold costs more and gold usually falls; when it drops, gold usually benefits.",
  sec:"Section 4 (Treasury)",cart:cartoon2,dat:data2,up:"Real yield falling",dn:"Real yield rising"},
 {n:3,t:"The Friday headcount",who:"CFTC (the futures referee)",when:"Fridays 3:30 pm NY (Saturday 4:30 am Perth); data is from the Tuesday before",
  say:["For each big market the report shows who holds what: big funds in one column, small accounts in another. It comes from the exchanges, so it is a real count, but three days old.","Think of a boat with everyone on one side. The count shows which side is crowded. It never tells you the day the weather changes.","The author's example: funds held their biggest pile of ten-year IOUs in three years before the bad jobs print, so there was little new buying left, which helps explain why the bond rally faded."],
  gold:"Check whether funds are heavily long gold. A crowded long can unwind fast on a hawkish surprise; a thin long leaves room to run if the news is friendly.",
  sec:"Section 5 (CFTC)",cart:cartoon3,dat:data3,up:"Positions light or shrinking shorts",dn:"Crowded long meets hawkish news"},
 {n:4,t:"The Wednesday number in your gas tank",who:"US Energy Information Administration",when:"Wednesdays 10:30 am NY (11:30 pm Perth)",
  say:["A barrel is 42 gallons, so ten dollars on the barrel is about 24 cents a gallon, and it takes two to three weeks to reach the pump.","The report counts how much oil went into or out of storage that week. Funds trust the count over a headline, because it shows whether oil really stopped arriving.","The author's example: a peace-deal headline died and oil spiked, but the next count showed 922,000 more barrels in storage than a week earlier (a drop was expected), and oil gave the spike back."],
  gold:"Oil moves inflation expectations, and inflation expectations move yields. A weak oil week can ease inflation worries (usually helpful for gold); a surprise draw can do the opposite.",
  sec:"Section 2 (EIA)",cart:cartoon4,dat:data4,up:"Big build: oil soft, inflation worry eases",dn:"Big draw: oil firm, inflation worry rises"},
 {n:5,t:"The 8:30 numbers",who:"Government statistics (jobs, inflation, growth)",when:"8:30 am NY (9:30 pm Perth), on a calendar published a year ahead",
  say:["The jobs number is a survey of roughly 119,000 employers plus about 60,000 households. Fewer than half of employers have replied when it first prints, and it is revised twice afterwards.","The author puts the error bar at plus or minus about 122,000 jobs, so a small number is a range, not a fact.","Machines trade the headline in a blink. Humans read the details an hour or three later and often push the other way. Selling at 8:30 can be right at 8:30 and wrong by the afternoon.","The author's example: inflation came in at 0.3 against a 0.4 forecast, the dollar was sold at 8:30, then ended the day higher."],
  gold:"Expect two moves. A weak jobs number or cool inflation usually lifts gold at first (fewer hikes expected). Watch whether it still holds after the details and revisions are read.",
  sec:"Section 1 (BLS)",cart:cartoon5,dat:data5,up:"Weak jobs or cool inflation, and it holds",dn:"Strong jobs or hot inflation"},
 {n:6,t:"The settle",who:"Each exchange, every day",when:"At the close. Gold futures settle in the afternoon New York time (check cmegroup.com for the exact minute)",
  say:["The price on your phone at the end of the day is the last trade, not the price your money is graded on. The settlement is the official number used for gains, losses and margin calls.","The author's example: oil traded as high as 96.54 and settled at 92.60 on the same day. Four dollars separated the screen from the books.","A fund on the wrong side of the settle must post more cash that night, which is why the last hour often runs against the first hour.","Quarter end adds rule-based flows: pension funds with too many stocks sell them and buy bonds into the close, by rule and not by opinion."],
  gold:"Judge a gold move by where it settles, not where it flashes. Be careful around month-end and quarter-end (next: 31 December), when forced flows can distort the close.",
  sec:"Section 6 (Gold) and the live charts",cart:cartoon6,dat:data6,up:"Settles above the news-day open",dn:"Flashes up, settles back down"},
 {n:7,t:"The banks' own report cards",who:"The biggest banks",when:"Before the open, four times a year (for example 6:45 am and 7:30 am NY), mid-month after each quarter",
  say:["Big banks file results in writing before the market opens. Because it is a filing, it cannot be spun.","The gap between what a bank pays on savings and what it charges on loans is its profit. When rates rise the gap often widens.","The author's example: one big bank's interest earnings were up 13% on the year, and its finance chief warned customers might move cash from checking to CDs; the next bank reported up 14%.","The filings are public hours before the 9:30 am open, which is the window the author says serious readers use."],
  gold:"Read the tone: if banks expect to keep earning well on high rates, it hints rates stay high for longer, which is a headwind for gold. Next batch is mid-January (check the dates).",
  sec:"Not on the site yet: an optional extra read",cart:cartoon7,dat:data7,up:"Banks flag falling rates or weak lending",dn:"Banks expect higher rates to last"}
];

/* ---------------- page ---------------- */
var CSS='#guide{margin:18px 0}#guide .gdh{width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-left:5px solid var(--purple);border-radius:12px;padding:12px 16px;cursor:pointer;font:inherit}#guide .gdh b{font-size:16px}#guide .gdh span.s{color:var(--mute);font-size:13px;display:block;font-weight:400}#guide .gdh .tg{font-size:13px;color:var(--purple);white-space:nowrap}'
 +'#guide .gdb{display:none}#guide.open .gdb{display:block}.gdt{display:flex;gap:8px;margin:12px 0}.gdt button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:6px 14px;cursor:pointer;font:inherit;font-size:13px}.gdt button.on{background:var(--purplebg);color:var(--purple);border-color:var(--purple);font-weight:600}.gdp{display:none}.gdp.on{display:block}'
 +'.gdn{font-size:12.5px;color:var(--mute);margin:6px 0 12px}.gdtbl{width:100%;border-collapse:collapse;font-size:13px}.gdtbl th{text-align:left;font-size:12px;color:var(--mute);border-bottom:1px solid var(--line);padding:5px 6px}.gdtbl td{padding:7px 6px;border-bottom:1px solid var(--line);vertical-align:top}.gdtbl td:first-child{font-weight:700;white-space:nowrap}.gdtw{overflow-x:auto}'
 +'.gdc{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin:14px 0}.gdc .gdhd{display:flex;gap:10px;align-items:center;margin-bottom:6px}.gdc .gdnum{flex:none;width:30px;height:30px;border-radius:50%;background:var(--purple);color:var(--bg);display:flex;align-items:center;justify-content:center;font-weight:700}.gdc h3{margin:0;font-size:16px}.gdc .gdm{font-size:12.5px;color:var(--mute);margin:2px 0 8px}.gdc ul{margin:8px 0;padding-left:18px}.gdc li{margin:4px 0;font-size:14px}'
 +'.gdg{border-radius:10px;padding:10px 12px;background:var(--amberbg);color:var(--amber);font-size:14px;margin:10px 0}.gdg b{display:block;margin-bottom:2px}.gdl{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 2px}.gdl span{font-size:12.5px;border-radius:999px;padding:3px 11px}.gdl .u{background:var(--tealbg);color:var(--teal)}.gdl .d{background:#fbe3e1;color:#a32d2a}.gdsec{font-size:12.5px;color:var(--mute)}'
 +'.gdchk label{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px solid var(--line);font-size:14px;cursor:pointer}.gdchk label:first-child{border-top:0}.gdchk input{margin-top:4px}.gdchk em{color:var(--mute);font-style:normal;font-size:12.5px;display:block}';
function summaryHTML(){
  var rows=CH.map(function(c){return '<tr><td>'+c.n+'. '+esc(c.t)+'</td><td>'+esc(c.who)+'</td><td>'+esc(c.when)+'</td><td>'+esc(c.gold.split(". ")[0].replace(/\.$/,""))+'.</td><td>'+esc(c.sec)+'</td></tr>'}).join("");
  return '<div class="gdn">Source: a free report by Nathan Banks (TradeWithBanks.com), summarised in my own words and pointed at gold. The report is also a sales page: the figures marked "the author\'s" are his and are not checked by this site, and he holds back his method. The ideas (first move vs second move, crowded positioning, the settle) are common market concepts. Not financial advice.</div>'
  +'<div class="card"><h3 style="margin-top:0">The idea in one minute</h3><p>Before the New York market opens at 9:30 am, the people who move prices have already read seven public papers. All seven follow a posted schedule. The market bell does not start the story; it is when everyone else learns what those papers said.</p><p>For gold, the same papers matter for one reason: they tell you what is happening to interest rates, the dollar and the crowd of traders. Higher real yields and a stronger dollar usually weigh on gold; lower ones help. The papers also tell you who is already positioned, which decides how hard a surprise can hit.</p><p style="margin-bottom:0">On this site, five of the seven already have their own reading section. The guide below shows how they fit together and what to look for.</p></div>'
  +'<div id="gdclock"></div>'
  +'<h3>The seven on one page (times are New York winter time, Perth is 13 hours ahead)</h3><div class="gdtw"><table class="gdtbl"><thead><tr><th>Paper</th><th>Who</th><th>When</th><th>For gold</th><th>On this site</th></tr></thead><tbody>'+rows+'</tbody></table></div>'
  +'<div class="card"><h3 style="margin-top:0">Five things to take away</h3><ul><li>The Fed sets the bottom brick, but the lenders (the Treasury page) set your mortgage, and the real yield is what drives gold.</li><li>A headcount of positions shows which side of the boat is crowded, never when it will tip.</li><li>Counts beat headlines: storage numbers and filings are harder to spin than news.</li><li>Expect two moves at 8:30: the machine move and the human move. Do not trust the first one alone.</li><li>The settle, not the flash, is the price that counts, and quarter-end rules can bend it.</li></ul></div>'
  +'<h3>Your pre-open checklist for gold (Perth times)</h3><div class="gdchk card" id="gdchk"></div>'}
function clockSVG(){
  var ev=[["6:45 am","7:45 pm","Bank filings","7",P],["8:30 am","9:30 pm","The 8:30 numbers","5",R],["9:30 am","10:30 pm","US open","",GREY],["10:30 am Wed","11:30 pm Wed","Oil storage","4",B],["2:00 pm","3:00 am","Fed decision","1",O],["3:30 pm","4:30 am","Treasury page / COT (Fri)","2, 3",G],["Close","","The settle","6",GOLD]],s="",x0=34,w=412;
  s+=T(240,20,"A day in New York time (Perth time under it)",{s:12})+'<line x1="'+x0+'" y1="92" x2="'+(x0+w)+'" y2="92" stroke="'+INK+'" stroke-width="3"/>';
  ev.forEach(function(e,i){var x=x0+w*i/(ev.length-1),up=i%2===0;s+='<circle cx="'+x+'" cy="92" r="8" fill="'+e[4]+'" stroke="'+INK+'" stroke-width="2.5"/>'+T(x,up?68:122,e[0],{s:10});if(e[1])s+=T(x,up?55:135,"("+e[1]+")",{s:9,w:600,c:"#555"});s+=T(x,up?42:150,e[2]+(e[3]?" ["+e[3]+"]":""),{s:9.5,w:600})});
  s+=T(240,176,"[number] = chapter in this guide",{s:10,w:500,i:1});
  return Svg(190,"Timeline of the seven papers across a New York day",s)}
function cartoonHTML(){var h='<div class="gdn">Each chapter: a cartoon of the idea, a chart from your own data where there is one, and what to look for on gold. The author\'s examples are labelled as his.</div>';
  CH.forEach(function(c){var dat="";try{dat=c.dat()||""}catch(e){}
    h+='<div class="gdc" id="gd'+c.n+'"><div class="gdhd"><span class="gdnum">'+c.n+'</span><h3>'+esc(c.t)+'</h3></div><div class="gdm">'+esc(c.who)+' | '+esc(c.when)+'</div>'+c.cart()+dat
     +'<ul>'+c.say.map(function(t){return '<li>'+esc(t)+'</li>'}).join("")+'</ul><div class="gdg"><b>What to look for on gold</b>'+esc(c.gold)+'</div><div class="gdl"><span class="u">&#9650; Gold-friendly: '+esc(c.up)+'</span><span class="d">&#9660; Gold-unfriendly: '+esc(c.dn)+'</span></div><div class="gdsec">On this site: '+esc(c.sec)+'</div></div>'});
  return h}
function perthDay(){return new Date(Date.now()+8*3600000-6*3600000).toISOString().slice(0,10)}
function checkItems(){return [["7:45 pm","Bank filings (only in earnings weeks)","Optional: did the big banks say rates stay high?"],["9:30 pm","The 8:30 numbers (jobs, CPI, growth)","Read section 1 first. Note the first move, then check again after an hour."],["11:30 pm Wed","Oil storage count","Section 2: more or less oil than expected?"],["3:00 am (decision days)","Fed decision, dot plot, minutes","Section 3: tone and vote count."],["4:30 am","Treasury yield page","Section 4: did the real yield rise or fall?"],["4:30 am Sat","CFTC headcount","Section 5: is the gold crowd long or thin?"],["End of day","The settle","Section 6: where did gold settle, not just flash?"]]}
function build(){var el=document.getElementById("guide");if(!el)return;
  var open=false;try{open=localStorage.getItem("ghub:guide")==="1"}catch(e){}
  el.innerHTML='<button class="gdh" id="gdtoggle" aria-expanded="false"><div><b>The 7 papers read before the open (a guide for gold)</b><span class="s">A summary page, then a cartoon walk through each paper with charts from your data. Read once, come back when a release is due.</span></div><span class="tg" id="gdtg">Show</span></button><div class="gdb"><div class="gdt"><button class="on" data-p="sum">Summary</button><button data-p="car">Cartoon guide</button></div><div class="gdp on" id="gdsum"></div><div class="gdp" id="gdcar"></div></div>';
  var set=function(o){el.classList.toggle("open",o);document.getElementById("gdtg").textContent=o?"Hide":"Show";document.getElementById("gdtoggle").setAttribute("aria-expanded",o);try{localStorage.setItem("ghub:guide",o?"1":"0")}catch(e){}};
  var filled=false,fill=function(){if(filled)return;filled=true;document.getElementById("gdsum").innerHTML=summaryHTML();document.getElementById("gdclock").innerHTML=clockSVG();document.getElementById("gdcar").innerHTML=cartoonHTML();
    var day=perthDay(),st={};try{st=JSON.parse(localStorage.getItem("ghub:gdchk")||"{}")}catch(e){}if(st.d!==day)st={d:day,k:[]};
    var box=document.getElementById("gdchk");box.innerHTML=checkItems().map(function(c,i){return '<label><input type="checkbox" data-i="'+i+'"'+(st.k.indexOf(i)>=0?" checked":"")+'><span><b>'+esc(c[0])+'</b> '+esc(c[1])+'<em>'+esc(c[2])+'</em></span></label>'}).join("");
    box.addEventListener("change",function(e){var i=+e.target.dataset.i,k=st.k.indexOf(i);if(e.target.checked&&k<0)st.k.push(i);if(!e.target.checked&&k>=0)st.k.splice(k,1);try{localStorage.setItem("ghub:gdchk",JSON.stringify(st))}catch(x){}})};
  document.getElementById("gdtoggle").onclick=function(){var o=!el.classList.contains("open");set(o);if(o)fill()};
  el.querySelectorAll(".gdt button").forEach(function(b){b.onclick=function(){el.querySelectorAll(".gdt button").forEach(function(x){x.classList.toggle("on",x===b)});document.getElementById("gdsum").classList.toggle("on",b.dataset.p==="sum");document.getElementById("gdcar").classList.toggle("on",b.dataset.p==="car")}});
  if(open){set(true);fill()}
  var nav=document.querySelector('nav a[href="#guide"]');if(nav)nav.addEventListener("click",function(){if(!el.classList.contains("open")){set(true);fill()}});
  window.__guideOpen=function(tab){set(true);fill();var b=el.querySelector('.gdt button[data-p="'+(tab||"sum")+'"]');if(b)b.click()}}
var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();
