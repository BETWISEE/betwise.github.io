const bets=[];
const selection=document.getElementById('selection');
const odds=document.getElementById('odds');
const list=document.getElementById('betsList');
const results=document.getElementById('results');
function render(){
  if(!bets.length){list.innerHTML='<div class="empty-state">Aún no has añadido selecciones.<br><span>Agrega una cuota para comenzar.</span></div>';results.hidden=true;return;}
  list.innerHTML='';
  bets.forEach((bet,index)=>{
    const row=document.createElement('div');row.className='bet-item';
    const info=document.createElement('div');const name=document.createElement('b');name.textContent=bet.name;const meta=document.createElement('small');meta.textContent=`Probabilidad implícita: ${(100/bet.odds).toFixed(1)}%`;info.append(name,meta);
    const right=document.createElement('div');right.className='bet-right';const price=document.createElement('strong');price.textContent=bet.odds.toFixed(2);const remove=document.createElement('button');remove.className='remove-bet';remove.textContent='×';remove.setAttribute('aria-label','Eliminar selección');remove.onclick=()=>{bets.splice(index,1);render();};right.append(price,remove);row.append(info,right);list.append(row);
  });
  const combined=bets.reduce((acc,b)=>acc*b.odds,1);document.getElementById('combined').textContent=combined.toFixed(2);document.getElementById('probability').textContent=(100/combined).toFixed(2)+'%';results.hidden=false;
}
document.getElementById('addBet').addEventListener('click',()=>{
  const name=selection.value.trim()||`Selección ${bets.length+1}`;const value=Number(odds.value);
  if(!Number.isFinite(value)||value<=1){odds.focus();odds.setCustomValidity('Introduce una cuota decimal mayor que 1.');odds.reportValidity();odds.setCustomValidity('');return;}
  bets.push({name,odds:value});selection.value='';odds.value='';render();selection.focus();
});
odds.addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('addBet').click();});
selection.addEventListener('keydown',e=>{if(e.key==='Enter')odds.focus();});
document.getElementById('clearBets').addEventListener('click',()=>{bets.length=0;render();});
document.getElementById('menuToggle').addEventListener('click',()=>{document.querySelector('.desktop-nav').classList.toggle('mobile-open');});
if('serviceWorker' in navigator && location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
