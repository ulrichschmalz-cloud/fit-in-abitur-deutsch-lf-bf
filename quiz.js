
function baueMC(q){
  const box=document.getElementById('quiz');let punkte=0,beantwortet=0;
  const st=document.createElement('div');st.className='stand';box.appendChild(st);
  function stand(){st.textContent=`Richtig: ${punkte} von ${beantwortet} beantwortet (${q.items.length} Aufgaben)`}
  q.items.forEach((it,i)=>{
    const k=document.createElement('div');k.className='karte';
    k.innerHTML=`<div class="frage">${i+1}. ${it.q}</div>`;
    const e=document.createElement('div');e.className='erkl';e.innerHTML=it.e||'';
    const opts=it.o.map((t,j)=>({t,j})).sort(()=>Math.random()-.5);
    let fertig=false;
    opts.forEach(({t,j})=>{const b=document.createElement('button');b.className='opt';b.innerHTML=t;b.dataset.j=j;
      b.onclick=()=>{if(fertig)return;fertig=true;beantwortet++;
        if(j===it.a){b.classList.add('richtig');punkte++;e.innerHTML='<b>Richtig.</b> '+(it.e||'')}
        else{b.classList.add('falsch');[...k.querySelectorAll('button.opt')].forEach(x=>{if(+x.dataset.j===it.a)x.classList.add('richtig')});e.innerHTML='<b>Noch nicht.</b> '+(it.e||'')}
        e.classList.add('zeigen');stand();};
      k.appendChild(b)});
    k.appendChild(e);box.appendChild(k)});
  stand();
}
function baueOrdnung(q){
  const box=document.getElementById('quiz');
  q.items.forEach((aufg,n)=>{
    const k=document.createElement('div');k.className='karte';
    k.innerHTML=`<div class="frage">${n+1}. ${aufg.q}</div>`;
    const ul=document.createElement('ul');ul.className='ord';
    let reihe=aufg.schritte.map((s,i)=>({s,i})).sort(()=>Math.random()-.5);
    function zeichne(){ul.innerHTML='';reihe.forEach((r,idx)=>{const li=document.createElement('li');
      li.innerHTML=`<span>${r.s}</span>`;const sp=document.createElement('span');
      const u=document.createElement('button');u.textContent='▲';u.onclick=()=>{if(idx>0){[reihe[idx-1],reihe[idx]]=[reihe[idx],reihe[idx-1]];zeichne()}};
      const d=document.createElement('button');d.textContent='▼';d.onclick=()=>{if(idx<reihe.length-1){[reihe[idx+1],reihe[idx]]=[reihe[idx],reihe[idx+1]];zeichne()}};
      sp.append(u,d);li.appendChild(sp);ul.appendChild(li)})}
    zeichne();k.appendChild(ul);
    const b=document.createElement('button');b.className='btn';b.textContent='Reihenfolge prüfen';
    const e=document.createElement('div');e.className='erkl';
    b.onclick=()=>{const ok=reihe.every((r,i)=>r.i===i);e.innerHTML=ok?'<b>Stimmig!</b> '+(aufg.e||''):'<b>Noch nicht ganz.</b> Richtige Folge: <ol>'+aufg.schritte.map(s=>'<li>'+s+'</li>').join('')+'</ol>'+(aufg.e||'');e.classList.add('zeigen')};
    k.append(b,e);box.appendChild(k)});
}
document.addEventListener('DOMContentLoaded',()=>{if(window.QUIZ){QUIZ.typ==='ordnung'?baueOrdnung(QUIZ):baueMC(QUIZ)}});
