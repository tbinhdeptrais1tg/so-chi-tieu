const KEY='sct_transactions_v1',SETTINGS='sct_settings_v1';
let transactions=[],viewDate=new Date(),selectedDay=null,entryType='expense';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>new Intl.NumberFormat('vi-VN',{maximumFractionDigits:0}).format(n)+' ₫';
const dateKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const monthName=d=>`Thg ${d.getMonth()+1}, ${d.getFullYear()}`;
function load(){try{transactions=JSON.parse(localStorage.getItem(KEY)||'[]')}catch{transactions=[]}try{let s=JSON.parse(localStorage.getItem(SETTINGS)||'{}');if(s.name){$('#app-name').value=s.name;$('#profile-app-name').textContent=s.name}if(s.color){document.documentElement.style.setProperty('--green',s.color);$('#accent-color').value=s.color}}catch{};render()}
function save(){localStorage.setItem(KEY,JSON.stringify(transactions));render()}
function monthItems(){return transactions.filter(t=>{let d=new Date(t.date);return d.getMonth()===viewDate.getMonth()&&d.getFullYear()===viewDate.getFullYear()})}
function render(){
 const items=monthItems(),income=items.filter(t=>t.type==='income').reduce((a,t)=>a+t.amount,0),expense=items.filter(t=>t.type==='expense').reduce((a,t)=>a+t.amount,0);
 $('#month-label').textContent=monthName(viewDate);$('#stats-month').textContent=monthName(viewDate);$('#available').textContent=money(income-expense);$('#month-income').textContent='+'+money(income);$('#month-expense').textContent='-'+money(expense);
 renderCalendar(items);renderRecent(items);renderStats(items,expense);
}
function renderCalendar(items){
 const grid=$('#calendar-grid');grid.innerHTML='';let first=new Date(viewDate.getFullYear(),viewDate.getMonth(),1),offset=(first.getDay()+6)%7,days=new Date(viewDate.getFullYear(),viewDate.getMonth()+1,0).getDate(),today=dateKey(new Date());
 for(let i=0;i<offset;i++){let b=document.createElement('div');b.className='day blank';grid.append(b)}
 for(let n=1;n<=days;n++){let key=dateKey(new Date(viewDate.getFullYear(),viewDate.getMonth(),n)),dayItems=items.filter(t=>dateKey(new Date(t.date))===key),spend=dayItems.filter(t=>t.type==='expense').reduce((a,t)=>a+t.amount,0),b=document.createElement('button');b.className='day'+(key===today?' today':'')+(key===selectedDay?' selected':'')+(spend?' has-expense':'');b.textContent=n;b.title=spend?money(spend):'';
 b.addEventListener('click',()=>{selectedDay=key;renderCalendar(items);let filtered=items.filter(t=>dateKey(new Date(t.date))===key);renderRecent(filtered,key)});grid.append(b)}
}
function renderRecent(items,dayLabel){let list=$('#recent-list');if(!items.length){list.innerHTML=`<p class="empty">${dayLabel?'Ngày này chưa có giao dịch.':'Chưa có giao dịch trong tháng.'}</p>`;return}list.innerHTML=items.slice().sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,8).map(t=>`<div class="tx"><div><b>${esc(t.category)}</b><small>${esc(t.note||'Giao dịch')} · ${new Date(t.date).toLocaleDateString('vi-VN')}</small></div><b class="${t.type==='income'?'positive':'negative'}">${t.type==='income'?'+':'−'}${money(t.amount)}</b></div>`).join('')}
function renderStats(items,expense){
 let expenses=items.filter(t=>t.type==='expense'),groups={};expenses.forEach(t=>groups[t.category]=(groups[t.category]||0)+t.amount);let sorted=Object.entries(groups).sort((a,b)=>b[1]-a[1]),top=sorted[0];
 $('#total-spent').textContent=money(expense);$('#daily-average').textContent=money(Math.round(expense/Math.max(1,new Date(viewDate.getFullYear(),viewDate.getMonth()+1,0).getDate())));$('#top-category').textContent=top?top[0]:'Chưa có';
 let pct=expense?Math.round(top[1]/expense*100):0;$('#donut').style.background=`conic-gradient(var(--orange) 0 ${pct}%,#657994 ${pct}% ${expense?100:0}%,transparent 100%)`;
 $('#category-list').innerHTML=sorted.length?sorted.map(([name,val],i)=>`<div class="cat-row"><div class="cat-head"><span>${esc(name)}</span><span>${money(val)}　<small>${Math.round(val/expense*100)}%</small></span></div><div class="bar"><i style="width:${val/expense*100}%"></i></div></div>`).join(''):'<p class="empty">Chưa có dữ liệu.</p>';
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function shift(n){viewDate=new Date(viewDate.getFullYear(),viewDate.getMonth()+n,1);selectedDay=null;render()}
$('#prev-month').onclick=()=>shift(-1);$('#next-month').onclick=()=>shift(1);$('#stats-prev').onclick=()=>shift(-1);$('#stats-next').onclick=()=>shift(1);
$$('.tab').forEach(b=>b.onclick=()=>{$$('.tab').forEach(x=>x.classList.toggle('active',x===b));$$('.page').forEach(x=>x.classList.toggle('active',x.id==='page-'+b.dataset.page));window.scrollTo({top:0,behavior:'smooth'})});
$('#add-transaction').onclick=()=>{$('#date').value=selectedDay||dateKey(new Date());$('#transaction-dialog').showModal()};
$$('#transaction-dialog [data-type]').forEach(b=>b.onclick=()=>{entryType=b.dataset.type;$$('#transaction-dialog [data-type]').forEach(x=>x.classList.toggle('active',x===b))});
$('#transaction-form').onsubmit=e=>{e.preventDefault();let amount=Number($('#amount').value.replace(/[^0-9]/g,''));if(!Number.isSafeInteger(amount)||amount<=0)return alert('Nhập số tiền hợp lệ nhé.');transactions.push({id:String(Date.now()),type:entryType,amount,category:$('#category').value,note:$('#note').value.trim(),date:new Date($('#date').value+'T12:00:00').toISOString()});localStorage.setItem(KEY,JSON.stringify(transactions));$('#transaction-dialog').close();e.target.reset();render()};
$('#theme-toggle').onclick=()=>document.body.classList.toggle('light');$('#profile-theme').onclick=()=>{document.body.classList.toggle('light');$('#profile-theme').textContent=document.body.classList.contains('light')?'Chế độ sáng':'Chế độ tối'};
$('#app-name').oninput=e=>{let n=e.target.value||'MONii';$('#profile-app-name').textContent=n;document.title=n;saveSettings({name:n})};
$('#accent-color').oninput=e=>{document.documentElement.style.setProperty('--green',e.target.value);saveSettings({color:e.target.value})};
function saveSettings(part){let s={};try{s=JSON.parse(localStorage.getItem(SETTINGS)||'{}')}catch{}localStorage.setItem(SETTINGS,JSON.stringify({...s,...part}))}
$('#clear-data').onclick=()=>{if(confirm('Xóa toàn bộ giao dịch đã lưu trên thiết bị?')){transactions=[];save()}};
$('#export-data').onclick=()=>{let blob=new Blob([JSON.stringify(transactions,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='monii-du-lieu.json';a.click();URL.revokeObjectURL(url)};
$$('[data-stat]').forEach(b=>b.onclick=()=>{$$('[data-stat]').forEach(x=>x.classList.toggle('active',x===b));if(b.dataset.stat==='trend')alert('Biểu đồ xu hướng sẽ được bổ sung trong bản tiếp theo.');});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
load();
