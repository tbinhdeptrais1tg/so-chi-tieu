const KEY='sct_transactions_v1';
const SETTINGS_KEY='sct_settings_v1';
const DEFAULT_SETTINGS={name:'Sổ Chi Tiêu',color:'#0f8b6d'};
let settings={...DEFAULT_SETTINGS};
let type='expense';let transactions=[];
const money=n=>new Intl.NumberFormat('vi-VN',{style:'currency',currency:'VND',maximumFractionDigits:0}).format(n);
function load(){
 try{transactions=JSON.parse(localStorage.getItem(KEY)||'[]')}catch{transactions=[]}
 try{settings={...DEFAULT_SETTINGS,...JSON.parse(localStorage.getItem(SETTINGS_KEY)||'{}')}}catch{settings={...DEFAULT_SETTINGS}}
 applySettings();render()
}
function saveSettings(){localStorage.setItem(SETTINGS_KEY,JSON.stringify(settings));applySettings()}
function applySettings(){
 const name=(settings.name||DEFAULT_SETTINGS.name).trim()||DEFAULT_SETTINGS.name;
 const color=/^#[0-9a-f]{6}$/i.test(settings.color)?settings.color:DEFAULT_SETTINGS.color;
 settings={name,color};
 document.documentElement.style.setProperty('--green',color);
 document.documentElement.style.setProperty('--green-soft',tintColor(color));
 document.querySelector('#app-name-heading').textContent=name;
 document.querySelector('#app-name-input').value=name;
 document.querySelector('#accent-color').value=color;
 document.querySelector('#color-value').textContent=color.toUpperCase();
 document.title=name;
 document.querySelector('#apple-title-meta').content=name;
 document.querySelector('#theme-color-meta').content=color;
}
function tintColor(hex){
 const n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;
 const mix=v=>Math.round(v+(255-v)*.88);
 return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}
document.querySelector('#app-name-input').addEventListener('input',e=>{
 settings.name=e.target.value.slice(0,32);saveSettings();
});
document.querySelector('#accent-color').addEventListener('input',e=>{
 settings.color=e.target.value;saveSettings();
});
document.querySelector('#reset-settings').addEventListener('click',()=>{
 settings={...DEFAULT_SETTINGS};saveSettings();
});
function save(){localStorage.setItem(KEY,JSON.stringify(transactions));render()}
function render(){
 const inc=transactions.filter(x=>x.type==='income').reduce((s,x)=>s+x.amount,0);
 const exp=transactions.filter(x=>x.type==='expense').reduce((s,x)=>s+x.amount,0);
 document.querySelector('#income').textContent=money(inc);document.querySelector('#expense').textContent=money(exp);document.querySelector('#balance').textContent=money(inc-exp);
 const box=document.querySelector('#transactions');
 if(!transactions.length){box.innerHTML='<p class="empty">Chưa có giao dịch. Hãy thêm khoản thu hoặc chi đầu tiên.</p>';return}
 box.innerHTML=transactions.slice().reverse().map(x=>`<div class="item"><div class="item-left"><div class="ico">${x.type==='income'?'↙':'↗'}</div><div><div class="item-title">${escapeHtml(x.category)}</div><div class="item-sub">${escapeHtml(x.note||'Không có ghi chú')} · ${new Date(x.date).toLocaleDateString('vi-VN')}</div></div></div><div class="${x.type==='income'?'positive':'negative'}">${x.type==='income'?'+':'−'}${money(x.amount)}</div></div>`).join('');
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
document.querySelectorAll('.seg').forEach(b=>b.addEventListener('click',()=>{type=b.dataset.type;document.querySelectorAll('.seg').forEach(x=>x.classList.toggle('active',x===b))}));
document.querySelector('#transaction-form').addEventListener('submit',e=>{e.preventDefault();const amount=Number(document.querySelector('#amount').value.replace(/[^0-9]/g,''));if(!Number.isSafeInteger(amount)||amount<=0){alert('Vui lòng nhập số tiền hợp lệ.');return}transactions.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),type,amount,category:document.querySelector('#category').value,note:document.querySelector('#note').value.trim(),date:new Date().toISOString()});save();e.target.reset();});
document.querySelector('#clear').addEventListener('click',()=>{if(confirm('Bạn có chắc muốn xóa toàn bộ giao dịch trên thiết bị này?')){transactions=[];save()}});
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));load();
