import{a as X}from"./chunk-XGXOFPZK.js";import{a as K,b as tt,c as et,f as W}from"./chunk-7KVTQO7X.js";import"./chunk-F6Z3FV26.js";import{ab as it,cb as nt,db as st,eb as rt,fb as at,gb as ot,hb as ct,ib as lt,j as O,kb as S}from"./chunk-YJBNTQBL.js";var q=(function(){var t=function(f,i,r,l){for(r=r||{},l=f.length;l--;r[f[l]]=i);return r},e=[6,8,10,11,12,14,16,17,18],s=[1,9],o=[1,10],n=[1,11],h=[1,12],c=[1,13],p=[1,14],y={trace:function(){},yy:{},symbols_:{error:2,start:3,journey:4,document:5,EOF:6,line:7,SPACE:8,statement:9,NEWLINE:10,title:11,acc_title:12,acc_title_value:13,acc_descr:14,acc_descr_value:15,acc_descr_multiline_value:16,section:17,taskName:18,taskData:19,$accept:0,$end:1},terminals_:{2:"error",4:"journey",6:"EOF",8:"SPACE",10:"NEWLINE",11:"title",12:"acc_title",13:"acc_title_value",14:"acc_descr",15:"acc_descr_value",16:"acc_descr_multiline_value",17:"section",18:"taskName",19:"taskData"},productions_:[0,[3,3],[5,0],[5,2],[7,2],[7,1],[7,1],[7,1],[9,1],[9,2],[9,2],[9,1],[9,1],[9,2]],performAction:function(f,i,r,l,u,a,g){var x=a.length-1;switch(u){case 1:return a[x-1];case 2:this.$=[];break;case 3:a[x-1].push(a[x]),this.$=a[x-1];break;case 4:case 5:this.$=a[x];break;case 6:case 7:this.$=[];break;case 8:l.setDiagramTitle(a[x].substr(6)),this.$=a[x].substr(6);break;case 9:this.$=a[x].trim(),l.setAccTitle(this.$);break;case 10:case 11:this.$=a[x].trim(),l.setAccDescription(this.$);break;case 12:l.addSection(a[x].substr(8)),this.$=a[x].substr(8);break;case 13:l.addTask(a[x-1],a[x]),this.$="task";break}},table:[{3:1,4:[1,2]},{1:[3]},t(e,[2,2],{5:3}),{6:[1,4],7:5,8:[1,6],9:7,10:[1,8],11:s,12:o,14:n,16:h,17:c,18:p},t(e,[2,7],{1:[2,1]}),t(e,[2,3]),{9:15,11:s,12:o,14:n,16:h,17:c,18:p},t(e,[2,5]),t(e,[2,6]),t(e,[2,8]),{13:[1,16]},{15:[1,17]},t(e,[2,11]),t(e,[2,12]),{19:[1,18]},t(e,[2,4]),t(e,[2,9]),t(e,[2,10]),t(e,[2,13])],defaultActions:{},parseError:function(f,i){if(i.recoverable)this.trace(f);else{var r=new Error(f);throw r.hash=i,r}},parse:function(f){var i=this,r=[0],l=[],u=[null],a=[],g=this.table,x="",D=0,Z=0,xt=2,J=1,kt=a.slice.call(arguments,1),k=Object.create(this.lexer),A={yy:{}};for(var R in this.yy)Object.prototype.hasOwnProperty.call(this.yy,R)&&(A.yy[R]=this.yy[R]);k.setInput(f,A.yy),A.yy.lexer=k,A.yy.parser=this,typeof k.yylloc>"u"&&(k.yylloc={});var B=k.yylloc;a.push(B);var _t=k.options&&k.options.ranges;typeof A.yy.parseError=="function"?this.parseError=A.yy.parseError:this.parseError=Object.getPrototypeOf(this).parseError;function bt(){var w;return w=l.pop()||k.lex()||J,typeof w!="number"&&(w instanceof Array&&(l=w,w=l.pop()),w=i.symbols_[w]||w),w}for(var _,T,b,Y,P={},L,$,Q,F;;){if(T=r[r.length-1],this.defaultActions[T]?b=this.defaultActions[T]:((_===null||typeof _>"u")&&(_=bt()),b=g[T]&&g[T][_]),typeof b>"u"||!b.length||!b[0]){var z="";F=[];for(L in g[T])this.terminals_[L]&&L>xt&&F.push("'"+this.terminals_[L]+"'");k.showPosition?z="Parse error on line "+(D+1)+`:
`+k.showPosition()+`
Expecting `+F.join(", ")+", got '"+(this.terminals_[_]||_)+"'":z="Parse error on line "+(D+1)+": Unexpected "+(_==J?"end of input":"'"+(this.terminals_[_]||_)+"'"),this.parseError(z,{text:k.match,token:this.terminals_[_]||_,line:k.yylineno,loc:B,expected:F})}if(b[0]instanceof Array&&b.length>1)throw new Error("Parse Error: multiple actions possible at state: "+T+", token: "+_);switch(b[0]){case 1:r.push(_),u.push(k.yytext),a.push(k.yylloc),r.push(b[1]),_=null,Z=k.yyleng,x=k.yytext,D=k.yylineno,B=k.yylloc;break;case 2:if($=this.productions_[b[1]][1],P.$=u[u.length-$],P._$={first_line:a[a.length-($||1)].first_line,last_line:a[a.length-1].last_line,first_column:a[a.length-($||1)].first_column,last_column:a[a.length-1].last_column},_t&&(P._$.range=[a[a.length-($||1)].range[0],a[a.length-1].range[1]]),Y=this.performAction.apply(P,[x,Z,D,A.yy,b[1],u,a].concat(kt)),typeof Y<"u")return Y;$&&(r=r.slice(0,-1*$*2),u=u.slice(0,-1*$),a=a.slice(0,-1*$)),r.push(this.productions_[b[1]][0]),u.push(P.$),a.push(P._$),Q=g[r[r.length-2]][r[r.length-1]],r.push(Q);break;case 3:return!0}}return!0}},m=(function(){var f={EOF:1,parseError:function(i,r){if(this.yy.parser)this.yy.parser.parseError(i,r);else throw new Error(i)},setInput:function(i,r){return this.yy=r||this.yy||{},this._input=i,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges&&(this.yylloc.range=[0,0]),this.offset=0,this},input:function(){var i=this._input[0];this.yytext+=i,this.yyleng++,this.offset++,this.match+=i,this.matched+=i;var r=i.match(/(?:\r\n?|\n).*/g);return r?(this.yylineno++,this.yylloc.last_line++):this.yylloc.last_column++,this.options.ranges&&this.yylloc.range[1]++,this._input=this._input.slice(1),i},unput:function(i){var r=i.length,l=i.split(/(?:\r\n?|\n)/g);this._input=i+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-r),this.offset-=r;var u=this.match.split(/(?:\r\n?|\n)/g);this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),l.length-1&&(this.yylineno-=l.length-1);var a=this.yylloc.range;return this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:l?(l.length===u.length?this.yylloc.first_column:0)+u[u.length-l.length].length-l[0].length:this.yylloc.first_column-r},this.options.ranges&&(this.yylloc.range=[a[0],a[0]+this.yyleng-r]),this.yyleng=this.yytext.length,this},more:function(){return this._more=!0,this},reject:function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},less:function(i){this.unput(this.match.slice(i))},pastInput:function(){var i=this.matched.substr(0,this.matched.length-this.match.length);return(i.length>20?"...":"")+i.substr(-20).replace(/\n/g,"")},upcomingInput:function(){var i=this.match;return i.length<20&&(i+=this._input.substr(0,20-i.length)),(i.substr(0,20)+(i.length>20?"...":"")).replace(/\n/g,"")},showPosition:function(){var i=this.pastInput(),r=new Array(i.length+1).join("-");return i+this.upcomingInput()+`
`+r+"^"},test_match:function(i,r){var l,u,a;if(this.options.backtrack_lexer&&(a={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges&&(a.yylloc.range=this.yylloc.range.slice(0))),u=i[0].match(/(?:\r\n?|\n).*/g),u&&(this.yylineno+=u.length),this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:u?u[u.length-1].length-u[u.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+i[0].length},this.yytext+=i[0],this.match+=i[0],this.matches=i,this.yyleng=this.yytext.length,this.options.ranges&&(this.yylloc.range=[this.offset,this.offset+=this.yyleng]),this._more=!1,this._backtrack=!1,this._input=this._input.slice(i[0].length),this.matched+=i[0],l=this.performAction.call(this,this.yy,this,r,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input&&(this.done=!1),l)return l;if(this._backtrack){for(var g in a)this[g]=a[g];return!1}return!1},next:function(){if(this.done)return this.EOF;this._input||(this.done=!0);var i,r,l,u;this._more||(this.yytext="",this.match="");for(var a=this._currentRules(),g=0;g<a.length;g++)if(l=this._input.match(this.rules[a[g]]),l&&(!r||l[0].length>r[0].length)){if(r=l,u=g,this.options.backtrack_lexer){if(i=this.test_match(l,a[g]),i!==!1)return i;if(this._backtrack){r=!1;continue}else return!1}else if(!this.options.flex)break}return r?(i=this.test_match(r,a[u]),i!==!1?i:!1):this._input===""?this.EOF:this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},lex:function(){var i=this.next();return i||this.lex()},begin:function(i){this.conditionStack.push(i)},popState:function(){var i=this.conditionStack.length-1;return i>0?this.conditionStack.pop():this.conditionStack[0]},_currentRules:function(){return this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1]?this.conditions[this.conditionStack[this.conditionStack.length-1]].rules:this.conditions.INITIAL.rules},topState:function(i){return i=this.conditionStack.length-1-Math.abs(i||0),i>=0?this.conditionStack[i]:"INITIAL"},pushState:function(i){this.begin(i)},stateStackSize:function(){return this.conditionStack.length},options:{"case-insensitive":!0},performAction:function(i,r,l,u){switch(l){case 0:break;case 1:break;case 2:return 10;case 3:break;case 4:break;case 5:return 4;case 6:return 11;case 7:return this.begin("acc_title"),12;case 8:return this.popState(),"acc_title_value";case 9:return this.begin("acc_descr"),14;case 10:return this.popState(),"acc_descr_value";case 11:this.begin("acc_descr_multiline");break;case 12:this.popState();break;case 13:return"acc_descr_multiline_value";case 14:return 17;case 15:return 18;case 16:return 19;case 17:return":";case 18:return 6;case 19:return"INVALID"}},rules:[/^(?:%(?!\{)[^\n]*)/i,/^(?:[^\}]%%[^\n]*)/i,/^(?:[\n]+)/i,/^(?:\s+)/i,/^(?:#[^\n]*)/i,/^(?:journey\b)/i,/^(?:title\s[^#\n;]+)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:section\s[^#:\n;]+)/i,/^(?:[^#:\n;]+)/i,/^(?::[^#\n;]+)/i,/^(?::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{acc_descr_multiline:{rules:[12,13],inclusive:!1},acc_descr:{rules:[10],inclusive:!1},acc_title:{rules:[8],inclusive:!1},INITIAL:{rules:[0,1,2,3,4,5,6,7,9,11,14,15,16,17,18,19],inclusive:!0}}};return f})();y.lexer=m;function d(){this.yy={}}return d.prototype=y,y.Parser=d,new d})();q.parser=q;var vt=q,E="",G=[],j=[],I=[],$t=function(){G.length=0,j.length=0,E="",I.length=0,nt()},wt=function(t){E=t,G.push(t)},Mt=function(){return G},St=function(){let t=ht(),e=100,s=0;for(;!t&&s<e;)t=ht(),s++;return j.push(...I),j},At=function(){let t=[];return j.forEach(e=>{e.people&&t.push(...e.people)}),[...new Set(t)].sort()},Tt=function(t,e){let s=e.substr(1).split(":"),o=0,n=[];s.length===1?(o=Number(s[0]),n=[]):(o=Number(s[0]),n=s[1].split(","));let h=n.map(p=>p.trim()),c={section:E,type:E,people:h,task:t,score:o};I.push(c)},Ct=function(t){let e={section:E,type:E,description:t,task:t,classes:[]};j.push(e)},ht=function(){let t=function(s){return I[s].processed},e=!0;for(let[s,o]of I.entries())t(s),e=e&&o.processed;return e},Pt=function(){return At()},ut={getConfig:()=>S().journey,clear:$t,setDiagramTitle:ct,getDiagramTitle:lt,setAccTitle:st,getAccTitle:rt,setAccDescription:at,getAccDescription:ot,addSection:wt,getSections:Mt,getTasks:St,addTask:Tt,addTaskOrg:Ct,getActors:Pt},Et=t=>`.label {
    font-family: 'trebuchet ms', verdana, arial, sans-serif;
    font-family: var(--mermaid-font-family);
    color: ${t.textColor};
  }
  .mouth {
    stroke: #666;
  }

  line {
    stroke: ${t.textColor}
  }

  .legend {
    fill: ${t.textColor};
  }

  .label text {
    fill: #333;
  }
  .label {
    color: ${t.textColor}
  }

  .face {
    ${t.faceColor?`fill: ${t.faceColor}`:"fill: #FFF8DC"};
    stroke: #999;
  }

  .node rect,
  .node circle,
  .node ellipse,
  .node polygon,
  .node path {
    fill: ${t.mainBkg};
    stroke: ${t.nodeBorder};
    stroke-width: 1px;
  }

  .node .label {
    text-align: center;
  }
  .node.clickable {
    cursor: pointer;
  }

  .arrowheadPath {
    fill: ${t.arrowheadColor};
  }

  .edgePath .path {
    stroke: ${t.lineColor};
    stroke-width: 1.5px;
  }

  .flowchart-link {
    stroke: ${t.lineColor};
    fill: none;
  }

  .edgeLabel {
    background-color: ${t.edgeLabelBackground};
    rect {
      opacity: 0.5;
    }
    text-align: center;
  }

  .cluster rect {
  }

  .cluster text {
    fill: ${t.titleColor};
  }

  div.mermaidTooltip {
    position: absolute;
    text-align: center;
    max-width: 200px;
    padding: 2px;
    font-family: 'trebuchet ms', verdana, arial, sans-serif;
    font-family: var(--mermaid-font-family);
    font-size: 12px;
    background: ${t.tertiaryColor};
    border: 1px solid ${t.border2};
    border-radius: 2px;
    pointer-events: none;
    z-index: 100;
  }

  .task-type-0, .section-type-0  {
    ${t.fillType0?`fill: ${t.fillType0}`:""};
  }
  .task-type-1, .section-type-1  {
    ${t.fillType0?`fill: ${t.fillType1}`:""};
  }
  .task-type-2, .section-type-2  {
    ${t.fillType0?`fill: ${t.fillType2}`:""};
  }
  .task-type-3, .section-type-3  {
    ${t.fillType0?`fill: ${t.fillType3}`:""};
  }
  .task-type-4, .section-type-4  {
    ${t.fillType0?`fill: ${t.fillType4}`:""};
  }
  .task-type-5, .section-type-5  {
    ${t.fillType0?`fill: ${t.fillType5}`:""};
  }
  .task-type-6, .section-type-6  {
    ${t.fillType0?`fill: ${t.fillType6}`:""};
  }
  .task-type-7, .section-type-7  {
    ${t.fillType0?`fill: ${t.fillType7}`:""};
  }

  .actor-0 {
    ${t.actor0?`fill: ${t.actor0}`:""};
  }
  .actor-1 {
    ${t.actor1?`fill: ${t.actor1}`:""};
  }
  .actor-2 {
    ${t.actor2?`fill: ${t.actor2}`:""};
  }
  .actor-3 {
    ${t.actor3?`fill: ${t.actor3}`:""};
  }
  .actor-4 {
    ${t.actor4?`fill: ${t.actor4}`:""};
  }
  .actor-5 {
    ${t.actor5?`fill: ${t.actor5}`:""};
  }
`,jt=Et,H=function(t,e){return K(t,e)},It=function(t,e){let s=t.append("circle").attr("cx",e.cx).attr("cy",e.cy).attr("class","face").attr("r",15).attr("stroke-width",2).attr("overflow","visible"),o=t.append("g");o.append("circle").attr("cx",e.cx-15/3).attr("cy",e.cy-15/3).attr("r",1.5).attr("stroke-width",2).attr("fill","#666").attr("stroke","#666"),o.append("circle").attr("cx",e.cx+15/3).attr("cy",e.cy-15/3).attr("r",1.5).attr("stroke-width",2).attr("fill","#666").attr("stroke","#666");function n(p){let y=X().startAngle(Math.PI/2).endAngle(3*(Math.PI/2)).innerRadius(7.5).outerRadius(6.8181818181818175);p.append("path").attr("class","mouth").attr("d",y).attr("transform","translate("+e.cx+","+(e.cy+2)+")")}function h(p){let y=X().startAngle(3*Math.PI/2).endAngle(5*(Math.PI/2)).innerRadius(7.5).outerRadius(6.8181818181818175);p.append("path").attr("class","mouth").attr("d",y).attr("transform","translate("+e.cx+","+(e.cy+7)+")")}function c(p){p.append("line").attr("class","mouth").attr("stroke",2).attr("x1",e.cx-5).attr("y1",e.cy+7).attr("x2",e.cx+5).attr("y2",e.cy+7).attr("class","mouth").attr("stroke-width","1px").attr("stroke","#666")}return e.score>3?n(o):e.score<3?h(o):c(o),s},ft=function(t,e){let s=t.append("circle");return s.attr("cx",e.cx),s.attr("cy",e.cy),s.attr("class","actor-"+e.pos),s.attr("fill",e.fill),s.attr("stroke",e.stroke),s.attr("r",e.r),s.class!==void 0&&s.attr("class",s.class),e.title!==void 0&&s.append("title").text(e.title),s},gt=function(t,e){return et(t,e)},Vt=function(t,e){function s(n,h,c,p,y){return n+","+h+" "+(n+c)+","+h+" "+(n+c)+","+(h+p-y)+" "+(n+c-y*1.2)+","+(h+p)+" "+n+","+(h+p)}let o=t.append("polygon");o.attr("points",s(e.x,e.y,50,20,7)),o.attr("class","labelBox"),e.y=e.y+e.labelMargin,e.x=e.x+.5*e.labelMargin,gt(t,e)},Dt=function(t,e,s){let o=t.append("g"),n=W();n.x=e.x,n.y=e.y,n.fill=e.fill,n.width=s.width*e.taskCount+s.diagramMarginX*(e.taskCount-1),n.height=s.height,n.class="journey-section section-type-"+e.num,n.rx=3,n.ry=3,H(o,n),mt(s)(e.text,o,n.x,n.y,n.width,n.height,{class:"journey-section section-type-"+e.num},s,e.colour)},yt=-1,Lt=function(t,e,s){let o=e.x+s.width/2,n=t.append("g");yt++,n.append("line").attr("id","task"+yt).attr("x1",o).attr("y1",e.y).attr("x2",o).attr("y2",450).attr("class","task-line").attr("stroke-width","1px").attr("stroke-dasharray","4 2").attr("stroke","#666"),It(n,{cx:o,cy:300+(5-e.score)*30,score:e.score});let c=W();c.x=e.x,c.y=e.y,c.fill=e.fill,c.width=s.width,c.height=s.height,c.class="task task-type-"+e.num,c.rx=3,c.ry=3,H(n,c);let p=e.x+14;e.people.forEach(y=>{let m=e.actors[y].color,d={cx:p,cy:e.y,r:7,fill:m,stroke:"#000",title:y,pos:e.actors[y].position};ft(n,d),p+=10}),mt(s)(e.task,n,c.x,c.y,c.width,c.height,{class:"task"},s,e.colour)},Ft=function(t,e){tt(t,e)},mt=(function(){function t(n,h,c,p,y,m,d,f){let i=h.append("text").attr("x",c+y/2).attr("y",p+m/2+5).style("font-color",f).style("text-anchor","middle").text(n);o(i,d)}function e(n,h,c,p,y,m,d,f,i){let{taskFontSize:r,taskFontFamily:l}=f,u=n.split(/<br\s*\/?>/gi);for(let a=0;a<u.length;a++){let g=a*r-r*(u.length-1)/2,x=h.append("text").attr("x",c+y/2).attr("y",p).attr("fill",i).style("text-anchor","middle").style("font-size",r).style("font-family",l);x.append("tspan").attr("x",c+y/2).attr("dy",g).text(u[a]),x.attr("y",p+m/2).attr("dominant-baseline","central").attr("alignment-baseline","central"),o(x,d)}}function s(n,h,c,p,y,m,d,f){let i=h.append("switch"),r=i.append("foreignObject").attr("x",c).attr("y",p).attr("width",y).attr("height",m).attr("position","fixed").append("xhtml:div").style("display","table").style("height","100%").style("width","100%");r.append("div").attr("class","label").style("display","table-cell").style("text-align","center").style("vertical-align","middle").text(n),e(n,i,c,p,y,m,d,f),o(r,d)}function o(n,h){for(let c in h)c in h&&n.attr(c,h[c])}return function(n){return n.textPlacement==="fo"?s:n.textPlacement==="old"?t:e}})(),Ot=function(t){t.append("defs").append("marker").attr("id","arrowhead").attr("refX",5).attr("refY",2).attr("markerWidth",6).attr("markerHeight",4).attr("orient","auto").append("path").attr("d","M 0,0 V 4 L6,2 Z")},V={drawRect:H,drawCircle:ft,drawSection:Dt,drawText:gt,drawLabel:Vt,drawTask:Lt,drawBackgroundRect:Ft,initGraphics:Ot},Nt=function(t){Object.keys(t).forEach(function(e){N[e]=t[e]})},M={};function Rt(t){let e=S().journey,s=60;Object.keys(M).forEach(o=>{let n=M[o].color,h={cx:20,cy:s,r:7,fill:n,stroke:"#000",pos:M[o].position};V.drawCircle(t,h);let c={x:40,y:s+7,fill:"#666",text:o,textMargin:e.boxTextMargin|5};V.drawText(t,c),s+=20})}var N=S().journey,C=N.leftMargin,Bt=function(t,e,s,o){let n=S().journey,h=S().securityLevel,c;h==="sandbox"&&(c=O("#i"+e));let p=h==="sandbox"?O(c.nodes()[0].contentDocument.body):O("body");v.init();let y=p.select("#"+e);V.initGraphics(y);let m=o.db.getTasks(),d=o.db.getDiagramTitle(),f=o.db.getActors();for(let g in M)delete M[g];let i=0;f.forEach(g=>{M[g]={color:n.actorColours[i%n.actorColours.length],position:i},i++}),Rt(y),v.insert(0,0,C,Object.keys(M).length*50),Yt(y,m,0);let r=v.getBounds();d&&y.append("text").text(d).attr("x",C).attr("font-size","4ex").attr("font-weight","bold").attr("y",25);let l=r.stopy-r.starty+2*n.diagramMarginY,u=C+r.stopx+2*n.diagramMarginX;it(y,l,u,n.useMaxWidth),y.append("line").attr("x1",C).attr("y1",n.height*4).attr("x2",u-C-4).attr("y2",n.height*4).attr("stroke-width",4).attr("stroke","black").attr("marker-end","url(#arrowhead)");let a=d?70:0;y.attr("viewBox",`${r.startx} -25 ${u} ${l+a}`),y.attr("preserveAspectRatio","xMinYMin meet"),y.attr("height",l+a+25)},v={data:{startx:void 0,stopx:void 0,starty:void 0,stopy:void 0},verticalPos:0,sequenceItems:[],init:function(){this.sequenceItems=[],this.data={startx:void 0,stopx:void 0,starty:void 0,stopy:void 0},this.verticalPos=0},updateVal:function(t,e,s,o){t[e]===void 0?t[e]=s:t[e]=o(s,t[e])},updateBounds:function(t,e,s,o){let n=S().journey,h=this,c=0;function p(y){return function(m){c++;let d=h.sequenceItems.length-c+1;h.updateVal(m,"starty",e-d*n.boxMargin,Math.min),h.updateVal(m,"stopy",o+d*n.boxMargin,Math.max),h.updateVal(v.data,"startx",t-d*n.boxMargin,Math.min),h.updateVal(v.data,"stopx",s+d*n.boxMargin,Math.max),y!=="activation"&&(h.updateVal(m,"startx",t-d*n.boxMargin,Math.min),h.updateVal(m,"stopx",s+d*n.boxMargin,Math.max),h.updateVal(v.data,"starty",e-d*n.boxMargin,Math.min),h.updateVal(v.data,"stopy",o+d*n.boxMargin,Math.max))}}this.sequenceItems.forEach(p())},insert:function(t,e,s,o){let n=Math.min(t,s),h=Math.max(t,s),c=Math.min(e,o),p=Math.max(e,o);this.updateVal(v.data,"startx",n,Math.min),this.updateVal(v.data,"starty",c,Math.min),this.updateVal(v.data,"stopx",h,Math.max),this.updateVal(v.data,"stopy",p,Math.max),this.updateBounds(n,c,h,p)},bumpVerticalPos:function(t){this.verticalPos=this.verticalPos+t,this.data.stopy=this.verticalPos},getVerticalPos:function(){return this.verticalPos},getBounds:function(){return this.data}},U=N.sectionFills,pt=N.sectionColours,Yt=function(t,e,s){let o=S().journey,n="",h=o.height*2+o.diagramMarginY,c=s+h,p=0,y="#CCC",m="black",d=0;for(let[f,i]of e.entries()){if(n!==i.section){y=U[p%U.length],d=p%U.length,m=pt[p%pt.length];let l=0,u=i.section;for(let g=f;g<e.length&&e[g].section==u;g++)l=l+1;let a={x:f*o.taskMargin+f*o.width+C,y:50,text:i.section,fill:y,num:d,colour:m,taskCount:l};V.drawSection(t,a,o),n=i.section,p++}let r=i.people.reduce((l,u)=>(M[u]&&(l[u]=M[u]),l),{});i.x=f*o.taskMargin+f*o.width+C,i.y=c,i.width=o.diagramMarginX,i.height=o.diagramMarginY,i.colour=m,i.fill=y,i.num=d,i.actors=r,V.drawTask(t,i,o),v.insert(i.x,i.y,i.x+i.width+o.taskMargin,450)}},dt={setConf:Nt,draw:Bt},Ut={parser:vt,db:ut,renderer:dt,styles:jt,init:t=>{dt.setConf(t.journey),ut.clear()}};export{Ut as diagram};
