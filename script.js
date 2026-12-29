// Vanilla JavaScript only: live filtering, statistics, status changes and add appointment.
const now = new Date();
const today = new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
const plusDays=n=>{const d=new Date(today+'T00:00:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
let data=[
{id:'CP-2041',patient:'Aarav Mehta',doctor:'Dr. Neha Kapoor',department:'Cardiology',date:today,time:'09:30',status:'Confirmed'},
{id:'CP-2042',patient:'Diya Singh',doctor:'Dr. Rahul Verma',department:'Pediatrics',date:today,time:'10:15',status:'Pending'},
{id:'CP-2043',patient:'Rohan Gupta',doctor:'Dr. Isha Nair',department:'Orthopedics',date:today,time:'11:00',status:'Completed'},
{id:'CP-2044',patient:'Ananya Das',doctor:'Dr. Neha Kapoor',department:'Cardiology',date:plusDays(1),time:'09:00',status:'Confirmed'},
{id:'CP-2045',patient:'Kabir Khan',doctor:'Dr. Meera Joshi',department:'General Medicine',date:plusDays(1),time:'12:30',status:'Pending'},
{id:'CP-2046',patient:'Sara Ali',doctor:'Dr. Isha Nair',department:'Orthopedics',date:plusDays(2),time:'14:00',status:'Confirmed'},
{id:'CP-2047',patient:'Vivaan Rao',doctor:'Dr. Meera Joshi',department:'General Medicine',date:plusDays(-1),time:'15:15',status:'Completed'},
{id:'CP-2048',patient:'Myra Patel',doctor:'Dr. Ankit Roy',department:'Dermatology',date:plusDays(3),time:'16:00',status:'Cancelled'}];
const $=s=>document.querySelector(s);
const pretty=d=>new Date(d+'T00:00:00').toLocaleDateString('en-IN',{day:'2-digit',month:'short'});
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function filtered(){const q=$('#search').value.trim().toLowerCase();return data.filter(a=>(!q||[a.patient,a.doctor,a.department,a.id].some(v=>v.toLowerCase().includes(q)))&&($('#department').value==='all'||a.department===$('#department').value)&&($('#status').value==='all'||a.status===$('#status').value)&&($('#date').value==='all'||($('#date').value==='today'&&a.date===today)||($('#date').value==='upcoming'&&a.date>today))).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time))}
function render(){const list=filtered();$('#rows').innerHTML=list.map(a=>`<tr><td>${escapeHTML(a.patient)}</td><td>${a.id}</td><td>${escapeHTML(a.doctor)}</td><td>${escapeHTML(a.department)}</td><td>${pretty(a.date)} · ${a.time}</td><td><span class="pill ${a.status.toLowerCase()}">${a.status}</span></td><td><select class="action" data-id="${a.id}" aria-label="Update ${escapeHTML(a.patient)}"><option value="">Update</option>${['Confirmed','Pending','Completed','Cancelled'].map(s=>`<option>${s}</option>`).join('')}</select></td></tr>`).join('');$('#empty').hidden=list.length>0;$('#count').textContent=`Showing ${list.length} of ${data.length} appointments`;['total','confirmed','pending','completed'].forEach((id,i)=>{$('#'+id).textContent=i===0?data.length:data.filter(a=>a.status===id[0].toUpperCase()+id.slice(1)).length});renderBars()}
function renderBars(){const counts={};data.forEach(a=>counts[a.department]=(counts[a.department]||0)+1);const max=Math.max(1,...Object.values(counts));$('#bars').innerHTML=Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([name,n])=>`<div class="bar"><span>${name}</span><div class="track"><div class="fill" style="width:${n/max*100}%"></div></div><b>${n}</b></div>`).join('')}
['search','department','status','date'].forEach(id=>$('#'+id).addEventListener(id==='search'?'input':'change',render));
$('#rows').addEventListener('change',e=>{if(!e.target.matches('.action')||!e.target.value)return;const a=data.find(x=>x.id===e.target.dataset.id);if(a)a.status=e.target.value;render()});
$('#clear').addEventListener('click',()=>{$('#search').value='';['department','status','date'].forEach(id=>$('#'+id).value='all');render()});
$('#pending-button').addEventListener('click',()=>{$('#status').value='Pending';$('#department').value=$('#date').value='all';$('#search').value='';render();$('#appointments').scrollIntoView({behavior:'smooth'})});
$('#add-button').addEventListener('click',()=>{$('#new-date').min=today;$('#modal').showModal()});$('#close').addEventListener('click',()=>$('#modal').close());
$('#new-form').addEventListener('submit',e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const f=new FormData(e.currentTarget);if(f.get('date')<today){$('#error').textContent='Choose today or a future date.';return}data.push({id:'CP-'+(2049+data.length-8),patient:f.get('patient').trim(),doctor:f.get('doctor').trim(),department:f.get('department'),date:f.get('date'),time:f.get('time'),status:f.get('status')});e.currentTarget.reset();$('#error').textContent='';$('#modal').close();$('#clear').click()});
render();