const $=s=>document.querySelector(s);
const fmt=n=>n.toLocaleString("es-ES")+" €";
let idx=0, caso, accs, pos, sel, checked, best={};

function cargar(i){idx=i;caso=CASOS[i];accs=caso.cuentas.map((a,k)=>({id:k,c:a[0],n:a[1],i:a[2],z:a[3]}));pos={};sel=null;checked=false;$("#msg").textContent="";render();}

const chip=(a,extra="")=>`<div class="chip ${extra}" draggable="true" data-id="${a.id}"><span class="cod">${a.c}</span><span>${a.n}</span><b class="${a.i<0?'neg':''}">${fmt(a.i)}</b></div>`;

function calcular(){
  const v={};
  ESTRUCTURA[caso.tipo].forEach(col=>col.filas.forEach(f=>{
    v[f.id]=f.s? f.s.reduce((t,k)=>t+(v[k]||0),0) : accs.filter(a=>pos[a.id]===f.id).reduce((t,a)=>t+a.i,0);
  }));
  return v;
}

function render(){
  $("#tabs").innerHTML=CASOS.map((c,i)=>`<button class="tab ${i==idx?'on':''}" data-caso="${i}">${c.tipo=="balance"?"⚖️":"📈"} ${c.titulo}${best[i]!=null?" ✅":""}</button>`).join("");
  $("#caso-titulo").textContent=caso.titulo; $("#caso-texto").textContent=caso.enunciado;
  const libres=accs.filter(a=>pos[a.id]==null);
  $("#banco").innerHTML=libres.length?libres.map(a=>chip(a,sel===a.id?"sel":"")).join(""):`<p class="font-bold text-emerald-600">🎉 Todas colocadas. ¡Pulsa Comprobar!</p>`;
  $("#pendientes").textContent=libres.length;
  const v=calcular();
  $("#estado").innerHTML=ESTRUCTURA[caso.tipo].map(col=>`<div class="card pb-3 px-3"><div class="col-t" style="background:${col.color}">${col.titulo}</div>`+
    col.filas.map(f=>f.s?`<div class="tot ${f.sub?'sub':''}"><span>${f.n}</span><b class="${v[f.id]<0?'text-red-300':''}">${fmt(v[f.id])}</b></div>`:
      `<div class="zone" data-z="${f.id}"><div class="zh"><span>${f.n}</span><span class="${v[f.id]<0?'neg':''}">${fmt(v[f.id])}</span></div>`+
      accs.filter(a=>pos[a.id]===f.id).map(a=>chip(a,"placed "+(checked?(a.z===f.id?"ok":"ko"):""))).join("")+`</div>`).join("")+`</div>`).join("");
  const r=$("#resumen");
  if(caso.tipo=="balance"){const d=v.TA-v.TPP, todo=libres.length==0;
    r.innerHTML=d===0&&v.TA!==0&&todo?`<span class="text-emerald-600">⚖️ ¡Balance cuadrado! ${fmt(v.TA)}</span>`:`<span class="text-slate-600">Activo ${fmt(v.TA)} · PN+Pasivo ${fmt(v.TPP)} · Diferencia <b class="${d?'neg':''}">${fmt(d)}</b></span>`;
  } else r.innerHTML=`<span class="${v.D<0?'neg':'text-emerald-600'}">${v.D<0?"📉 Pérdida":"📈 Beneficio"} del ejercicio: ${fmt(v.D)}</span>`;
}

function mover(id,z){pos[id]=z;sel=null;checked=false;$("#msg").textContent="";render();}

function confeti(){for(let i=0;i<40;i++){const s=document.createElement("span");s.className="conf";s.textContent=["🎉","💶","⭐","📒","✨"][i%5];
  s.style.left=Math.random()*100+"vw";s.style.animationDelay=Math.random()*.8+"s";document.body.appendChild(s);setTimeout(()=>s.remove(),3500);}}

function comprobar(){
  checked=true;const ok=accs.filter(a=>pos[a.id]===a.z).length, n=accs.length, perfecto=ok===n;
  const pts=ok*10+(perfecto?50:0); if(best[idx]==null||pts>best[idx])best[idx]=pts;
  render();
  $("#msg").textContent=perfecto?"🏆 ¡Perfecto! +"+pts+" puntos":`${ok}/${n} correctas. Corrige las rojas y vuelve a comprobar 💪`;
  if(perfecto)confeti();
  $("#puntos").textContent=Object.values(best).reduce((a,b)=>a+b,0);
  $("#nivel").textContent=Object.keys(best).length+"/"+CASOS.length;
}

document.addEventListener("click",e=>{
  const t=e.target.closest("[data-caso]"); if(t)return cargar(+t.dataset.caso);
  const p=e.target.closest(".placed"); if(p){pos[p.dataset.id]=null;checked=false;return render();}
  const c=e.target.closest("#banco .chip"); if(c){sel=sel===+c.dataset.id?null:+c.dataset.id;return render();}
  const z=e.target.closest(".zone"); if(z&&sel!=null)mover(sel,z.dataset.z);
});
document.addEventListener("dragstart",e=>{const c=e.target.closest(".chip");if(c)e.dataTransfer.setData("text/plain",c.dataset.id);});
document.addEventListener("dragover",e=>{const z=e.target.closest(".zone");if(z){e.preventDefault();z.classList.add("over");}});
document.addEventListener("dragleave",e=>{const z=e.target.closest(".zone");if(z)z.classList.remove("over");});
document.addEventListener("drop",e=>{const z=e.target.closest(".zone");if(z){e.preventDefault();mover(+e.dataTransfer.getData("text/plain"),z.dataset.z);}});
$("#btnCheck").onclick=comprobar;
$("#btnReset").onclick=()=>cargar(idx);
$("#btnSol").onclick=()=>{accs.forEach(a=>pos[a.id]=a.z);checked=true;render();$("#msg").textContent="Solución mostrada (no suma puntos) 👀";};
$("#nivel").textContent="0/"+CASOS.length;
cargar(0);
