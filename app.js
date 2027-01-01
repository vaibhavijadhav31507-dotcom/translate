const $=q=>document.querySelector(q);
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
if($('#dots')){const n=new Date(),d=Math.round((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(2027,0,1))/864e5)+1,k=Math.max(0,Math.min(365,d));
for(let i=0;i<365;i++){const x=document.createElement('i');if(i<k)x.className='on';$('#dots').append(x)}
$('#count').textContent=d<1?'2027 has not started yet.':d>365?'2027 is complete.':`Day ${d} of 365. ${365-d} days remain after today.`}
if($('#cal'))for(let m=0;m<12;m++){const f=new Date(2027,m,1),len=new Date(2027,m+1,0).getDate();
let h=`<table><caption>${f.toLocaleString('en',{month:'long'})} 2027</caption><tr>${['Su','Mo','Tu','We','Th','Fr','Sa'].map(x=>`<th>${x}</th>`).join('')}</tr><tr>${'<td></td>'.repeat(f.getDay())}`;
for(let d=1;d<=len;d++){const w=(f.getDay()+d-1)%7;h+=`<td class="${w?'':'sun'}">${d}</td>`;if(w==6)h+='</tr><tr>'}
$('#cal').insertAdjacentHTML('beforeend',h+'</tr></table>')}
if($('#pf')){let g=[];try{g=JSON.parse(localStorage.goals||'[]')}catch{}
const draw=()=>{$('#goals').replaceChildren(...g.map((t,i)=>{const l=document.createElement('li'),b=document.createElement('button');l.textContent=t+' ';b.textContent='Remove';b.onclick=()=>{g.splice(i,1);save()};l.append(b);return l}))};
const save=()=>{try{localStorage.goals=JSON.stringify(g)}catch{}draw()};
$('#pf').onsubmit=e=>{e.preventDefault();const v=$('#g').value.trim();if(v){g.push(v);save();e.target.reset()}};draw()}