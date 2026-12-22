import{a as O}from"./chunk-F5ZRZGAJ.js";import{a as G}from"./chunk-GNQELYVX.js";import{v as q}from"./chunk-5F2F27WI.js";import{J as $,N as M,Qa as C,R as L,Ra as A,S as N,V as R,Za as W,bb as X,e as f,ea as V,g as P,h as F,i as E,j as T,kb as v,za as U}from"./chunk-YJBNTQBL.js";function Q(e){return typeof e=="string"?new E([document.querySelectorAll(e)],[document.documentElement]):new E([P(e)],F)}function de(e,o){return!!e.children(o).length}function pe(e){return D(e.v)+":"+D(e.w)+":"+D(e.name)}var Y=/:/g;function D(e){return e?String(e).replace(Y,"\\:"):""}function Z(e,o){o&&e.attr("style",o)}function be(e,o,c){o&&e.attr("class",o).attr("class",c+" "+e.attr("class"))}function we(e,o){var c=o.graph();if(U(c)){var l=c.transition;if(V(l))return l(e)}return e}function ee(e,o){var c=e.append("foreignObject").attr("width","100000"),l=c.append("xhtml:div");l.attr("xmlns","http://www.w3.org/1999/xhtml");var i=o.label;switch(typeof i){case"function":l.insert(i);break;case"object":l.insert(function(){return i});break;default:l.html(i)}Z(l,o.labelStyle),l.style("display","inline-block"),l.style("white-space","nowrap");var p=l.node().getBoundingClientRect();return c.attr("width",p.width).attr("height",p.height),c}var H={},te=function(e){let o=Object.keys(e);for(let c of o)H[c]=e[c]},J=async function(e,o,c,l,i,p){let u=l.select(`[id="${c}"]`),n=Object.keys(e);for(let b of n){let r=e[b],y="default";r.classes.length>0&&(y=r.classes.join(" ")),y=y+" flowchart-label";let h=A(r.styles),t=r.text!==void 0?r.text:r.id,s;if(f.info("vertex",r,r.labelType),r.labelType==="markdown")f.info("vertex",r,r.labelType);else if(M(v().flowchart.htmlLabels))s=ee(u,{label:t}).node(),s.parentNode.removeChild(s);else{let k=i.createElementNS("http://www.w3.org/2000/svg","text");k.setAttribute("style",h.labelStyle.replace("color:","fill:"));let _=t.split(N.lineBreakRegex);for(let B of _){let d=i.createElementNS("http://www.w3.org/2000/svg","tspan");d.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:space","preserve"),d.setAttribute("dy","1em"),d.setAttribute("x","1"),d.textContent=B,k.appendChild(d)}s=k}let w=0,a="";switch(r.type){case"round":w=5,a="rect";break;case"square":a="rect";break;case"diamond":a="question";break;case"hexagon":a="hexagon";break;case"odd":a="rect_left_inv_arrow";break;case"lean_right":a="lean_right";break;case"lean_left":a="lean_left";break;case"trapezoid":a="trapezoid";break;case"inv_trapezoid":a="inv_trapezoid";break;case"odd_right":a="rect_left_inv_arrow";break;case"circle":a="circle";break;case"ellipse":a="ellipse";break;case"stadium":a="stadium";break;case"subroutine":a="subroutine";break;case"cylinder":a="cylinder";break;case"group":a="rect";break;case"doublecircle":a="doublecircle";break;default:a="rect"}let S=await L(t,v());o.setNode(r.id,{labelStyle:h.labelStyle,shape:a,labelText:S,labelType:r.labelType,rx:w,ry:w,class:y,style:h.style,id:r.id,link:r.link,linkTarget:r.linkTarget,tooltip:p.db.getTooltip(r.id)||"",domId:p.db.lookUpDomId(r.id),haveCallback:r.haveCallback,width:r.type==="group"?500:void 0,dir:r.dir,type:r.type,props:r.props,padding:v().flowchart.padding}),f.info("setNode",{labelStyle:h.labelStyle,labelType:r.labelType,shape:a,labelText:S,rx:w,ry:w,class:y,style:h.style,id:r.id,domId:p.db.lookUpDomId(r.id),width:r.type==="group"?500:void 0,type:r.type,dir:r.dir,props:r.props,padding:v().flowchart.padding})}},K=async function(e,o,c){f.info("abc78 edges = ",e);let l=0,i={},p,u;if(e.defaultStyle!==void 0){let n=A(e.defaultStyle);p=n.style,u=n.labelStyle}for(let n of e){l++;let b="L-"+n.start+"-"+n.end;i[b]===void 0?(i[b]=0,f.info("abc78 new entry",b,i[b])):(i[b]++,f.info("abc78 new entry",b,i[b]));let r=b+"-"+i[b];f.info("abc78 new link id to be used is",b,r,i[b]);let y="LS-"+n.start,h="LE-"+n.end,t={style:"",labelStyle:""};switch(t.minlen=n.length||1,n.type==="arrow_open"?t.arrowhead="none":t.arrowhead="normal",t.arrowTypeStart="arrow_open",t.arrowTypeEnd="arrow_open",n.type){case"double_arrow_cross":t.arrowTypeStart="arrow_cross";case"arrow_cross":t.arrowTypeEnd="arrow_cross";break;case"double_arrow_point":t.arrowTypeStart="arrow_point";case"arrow_point":t.arrowTypeEnd="arrow_point";break;case"double_arrow_circle":t.arrowTypeStart="arrow_circle";case"arrow_circle":t.arrowTypeEnd="arrow_circle";break}let s="",w="";switch(n.stroke){case"normal":s="fill:none;",p!==void 0&&(s=p),u!==void 0&&(w=u),t.thickness="normal",t.pattern="solid";break;case"dotted":t.thickness="normal",t.pattern="dotted",t.style="fill:none;stroke-width:2px;stroke-dasharray:3;";break;case"thick":t.thickness="thick",t.pattern="solid",t.style="stroke-width: 3.5px;fill:none;";break;case"invisible":t.thickness="invisible",t.pattern="solid",t.style="stroke-width: 0;fill:none;";break}if(n.style!==void 0){let a=A(n.style);s=a.style,w=a.labelStyle}t.style=t.style+=s,t.labelStyle=t.labelStyle+=w,n.interpolate!==void 0?t.curve=C(n.interpolate,$):e.defaultInterpolate!==void 0?t.curve=C(e.defaultInterpolate,$):t.curve=C(H.curve,$),n.text===void 0?n.style!==void 0&&(t.arrowheadStyle="fill: #333"):(t.arrowheadStyle="fill: #333",t.labelpos="c"),t.labelType=n.labelType,t.label=await L(n.text.replace(N.lineBreakRegex,`
`),v()),n.style===void 0&&(t.style=t.style||"stroke: #333; stroke-width: 1.5px;fill:none;"),t.labelStyle=t.labelStyle.replace("color:","fill:"),t.id=r,t.classes="flowchart-link "+y+" "+h,o.setEdge(n.start,n.end,t,l)}},re=function(e,o){return o.db.getClasses()},oe=async function(e,o,c,l){f.info("Drawing flowchart");let i=l.db.getDirection();i===void 0&&(i="TD");let{securityLevel:p,flowchart:u}=v(),n=u.nodeSpacing||50,b=u.rankSpacing||50,r;p==="sandbox"&&(r=T("#i"+o));let y=p==="sandbox"?T(r.nodes()[0].contentDocument.body):T("body"),h=p==="sandbox"?r.nodes()[0].contentDocument:document,t=new q({multigraph:!0,compound:!0}).setGraph({rankdir:i,nodesep:n,ranksep:b,marginx:0,marginy:0}).setDefaultEdgeLabel(function(){return{}}),s,w=l.db.getSubGraphs();f.info("Subgraphs - ",w);for(let d=w.length-1;d>=0;d--)s=w[d],f.info("Subgraph - ",s),l.db.addVertex(s.id,{text:s.title,type:s.labelType},"group",void 0,s.classes,s.dir);let a=l.db.getVertices(),S=l.db.getEdges();f.info("Edges",S);let k=0;for(k=w.length-1;k>=0;k--){s=w[k],Q("cluster").append("text");for(let d=0;d<s.nodes.length;d++)f.info("Setting up subgraphs",s.nodes[d],s.id),t.setParent(s.nodes[d],s.id)}await J(a,t,o,y,h,l),await K(S,t);let _=y.select(`[id="${o}"]`),B=y.select("#"+o+" g");if(await G(B,t,["point","circle","cross"],"flowchart",o),W.insertTitle(_,"flowchartTitleText",u.titleTopMargin,l.db.getDiagramTitle()),X(t,_,u.diagramPadding,u.useMaxWidth),l.db.indexNodes("subGraph"+k),!u.htmlLabels){let d=h.querySelectorAll('[id="'+o+'"] .edgeLabel .label');for(let x of d){let m=x.getBBox(),g=h.createElementNS("http://www.w3.org/2000/svg","rect");g.setAttribute("rx",0),g.setAttribute("ry",0),g.setAttribute("width",m.width),g.setAttribute("height",m.height),x.insertBefore(g,x.firstChild)}}Object.keys(a).forEach(function(d){let x=a[d];if(x.link){let m=T("#"+o+' [id="'+d+'"]');if(m){let g=h.createElementNS("http://www.w3.org/2000/svg","a");g.setAttributeNS("http://www.w3.org/2000/svg","class",x.classes.join(" ")),g.setAttributeNS("http://www.w3.org/2000/svg","href",x.link),g.setAttributeNS("http://www.w3.org/2000/svg","rel","noopener"),p==="sandbox"?g.setAttributeNS("http://www.w3.org/2000/svg","target","_top"):x.linkTarget&&g.setAttributeNS("http://www.w3.org/2000/svg","target",x.linkTarget);let j=m.insert(function(){return g},":first-child"),z=m.select(".label-container");z&&j.append(function(){return z.node()});let I=m.select(".label");I&&j.append(function(){return I.node()})}}})},fe={setConf:te,addVertices:J,addEdges:K,getClasses:re,draw:oe},le=(e,o)=>{let c=O,l=c(e,"r"),i=c(e,"g"),p=c(e,"b");return R(l,i,p,o)},ae=e=>`.label {
    font-family: ${e.fontFamily};
    color: ${e.nodeTextColor||e.textColor};
  }
  .cluster-label text {
    fill: ${e.titleColor};
  }
  .cluster-label span,p {
    color: ${e.titleColor};
  }

  .label text,span,p {
    fill: ${e.nodeTextColor||e.textColor};
    color: ${e.nodeTextColor||e.textColor};
  }

  .node rect,
  .node circle,
  .node ellipse,
  .node polygon,
  .node path {
    fill: ${e.mainBkg};
    stroke: ${e.nodeBorder};
    stroke-width: 1px;
  }
  .flowchart-label text {
    text-anchor: middle;
  }
  // .flowchart-label .text-outer-tspan {
  //   text-anchor: middle;
  // }
  // .flowchart-label .text-inner-tspan {
  //   text-anchor: start;
  // }

  .node .katex path {
    fill: #000;
    stroke: #000;
    stroke-width: 1px;
  }

  .node .label {
    text-align: center;
  }
  .node.clickable {
    cursor: pointer;
  }

  .arrowheadPath {
    fill: ${e.arrowheadColor};
  }

  .edgePath .path {
    stroke: ${e.lineColor};
    stroke-width: 2.0px;
  }

  .flowchart-link {
    stroke: ${e.lineColor};
    fill: none;
  }

  .edgeLabel {
    background-color: ${e.edgeLabelBackground};
    rect {
      opacity: 0.5;
      background-color: ${e.edgeLabelBackground};
      fill: ${e.edgeLabelBackground};
    }
    text-align: center;
  }

  /* For html labels only */
  .labelBkg {
    background-color: ${le(e.edgeLabelBackground,.5)};
    // background-color: 
  }

  .cluster rect {
    fill: ${e.clusterBkg};
    stroke: ${e.clusterBorder};
    stroke-width: 1px;
  }

  .cluster text {
    fill: ${e.titleColor};
  }

  .cluster span,p {
    color: ${e.titleColor};
  }
  /* .cluster div {
    color: ${e.titleColor};
  } */

  div.mermaidTooltip {
    position: absolute;
    text-align: center;
    max-width: 200px;
    padding: 2px;
    font-family: ${e.fontFamily};
    font-size: 12px;
    background: ${e.tertiaryColor};
    border: 1px solid ${e.border2};
    border-radius: 2px;
    pointer-events: none;
    z-index: 100;
  }

  .flowchartTitleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${e.textColor};
  }
`,ue=ae;export{Q as a,de as b,pe as c,Z as d,be as e,we as f,ee as g,fe as h,ue as i};
