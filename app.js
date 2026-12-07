const KEY = "motocare-demo-v1";
const seed = {
  orders:[
    {id:"MC-20261207-01",name:"陳先生",phone:"0912345168",plate:"KQX-2187",vehicle:"Yamaha 勁戰六代",service:"更換機油、檢查煞車",amount:850,status:"施工中",date:"2026-12-07",due:"今日 17:30"},
    {id:"MC-20261207-02",name:"林小姐",phone:"0928123405",plate:"RDT-5621",vehicle:"SYM Jet SL",service:"更換前輪輪胎",amount:2200,status:"待檢修",date:"2026-12-07",due:"今日 18:00"},
    {id:"MC-20261206-08",name:"王先生",phone:"0987654321",plate:"LPA-9035",vehicle:"Kymco Like 150",service:"電瓶檢測與更換",amount:1600,status:"待取車",date:"2026-12-06",due:"今日 16:00"},
    {id:"MC-20261206-05",name:"張先生",phone:"0911222333",plate:"NBF-7712",vehicle:"Honda Fit",service:"定期保養",amount:1250,status:"已完成",date:"2026-12-06",due:"已交車"}
  ],
  customers:[
    {name:"陳先生",phone:"0912345168",plate:"KQX-2187",vehicle:"Yamaha 勁戰六代",note:"每 1,000 公里定期保養"},
    {name:"林小姐",phone:"0928123405",plate:"RDT-5621",vehicle:"SYM Jet SL",note:"偏好電話聯絡"},
    {name:"王先生",phone:"0987654321",plate:"LPA-9035",vehicle:"Kymco Like 150",note:"曾更換電瓶"},
    {name:"張先生",phone:"0911222333",plate:"NBF-7712",vehicle:"Honda Fit",note:"定期保養客戶"}
  ],
  parts:[
    {id:"PT-001",name:"機油 10W-40",category:"油品",stock:18,safe:10,price:280},
    {id:"PT-002",name:"火星塞",category:"引擎零件",stock:4,safe:8,price:180},
    {id:"PT-003",name:"煞車皮（前）",category:"煞車系統",stock:3,safe:6,price:450},
    {id:"PT-004",name:"電瓶 YTX7A",category:"電系零件",stock:9,safe:4,price:1250},
    {id:"PT-005",name:"前輪輪胎 110/70",category:"輪胎",stock:2,safe:5,price:1850},
    {id:"PT-006",name:"空氣濾芯",category:"引擎零件",stock:15,safe:6,price:220}
  ]
};
let data = loadData();
let modalType = "";
function loadData(){try{const v=JSON.parse(localStorage.getItem(KEY));return v&&v.orders&&v.customers&&v.parts?v:structuredClone(seed)}catch{return structuredClone(seed)}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));renderAll()}
function money(n){return "NT$ "+Number(n||0).toLocaleString("zh-TW")}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function statusClass(s){return s==="待檢修"?"wait":s==="施工中"?"doing":s==="待取車"?"ready":"done"}
function statusBadge(s){return '<span class="status '+statusClass(s)+'">'+escapeHtml(s)+'</span>'}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function go(page){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));const labels={dashboard:"營運總覽",orders:"維修工單",customers:"客戶與車輛",inventory:"零件庫存",tracking:"客戶進度查詢",reports:"營運報表"};document.getElementById("pageTitle").textContent=labels[page]||"營運總覽";document.getElementById("sidebar").classList.remove("open")}
function renderDashboard(){
 const pending=data.orders.filter(o=>o.status!=="已完成").length,low=data.parts.filter(p=>p.stock<p.safe).length;
 document.getElementById("pendingOrders").textContent=String(pending).padStart(2,"0");
 document.getElementById("lowStockCount").textContent=String(low).padStart(2,"0");
 document.getElementById("navPending").textContent=pending;
 const rev=data.orders.reduce((s,o)=>s+Number(o.amount||0),0);
 document.getElementById("monthlyRevenue").textContent=money(rev);
 document.getElementById("todayOrders").textContent=String(data.orders.filter(o=>o.date==="2026-12-07").length+4).padStart(2,"0");
 document.getElementById("recentOrders").innerHTML=data.orders.slice(0,5).map(o=>'<tr><td><b>'+escapeHtml(o.id)+'</b></td><td><b>'+escapeHtml(o.name)+'</b><br><span class="muted">'+escapeHtml(o.plate)+'</span></td><td>'+escapeHtml(o.service)+'</td><td>'+statusBadge(o.status)+'</td><td>'+money(o.amount)+'</td></tr>').join("")||'<tr><td colspan="5">目前沒有工單</td></tr>';
 document.getElementById("stockAlerts").innerHTML=data.parts.filter(p=>p.stock<p.safe).map(p=>'<div class="alert"><span class="alert-mark">!</span><span><b>'+escapeHtml(p.name)+'</b><small>'+escapeHtml(p.id)+' · 安全庫存 '+p.safe+'</small></span><em>剩 '+p.stock+' 件</em></div>').join("")||'<p class="muted">目前沒有低庫存提醒。</p>';
}
function renderOrders(){
 const q=(document.getElementById("orderSearch")?.value||"").toLowerCase(),f=document.getElementById("orderFilter")?.value||"all";
 const list=data.orders.filter(o=>(f==="all"||o.status===f)&&[o.id,o.name,o.plate,o.service].join(" ").toLowerCase().includes(q));
 document.getElementById("ordersTable").innerHTML=list.map(o=>'<tr><td><b>'+escapeHtml(o.id)+'</b><br><span class="muted">'+escapeHtml(o.date)+'</span></td><td>'+escapeHtml(o.name)+'</td><td>'+escapeHtml(o.plate)+'<br><span class="muted">'+escapeHtml(o.vehicle)+'</span></td><td>'+escapeHtml(o.service)+'</td><td>'+money(o.amount)+'</td><td><select class="status-select" data-status="'+escapeHtml(o.id)+'">'+["待檢修","施工中","待取車","已完成"].map(s=>'<option '+(s===o.status?"selected":"")+'>'+s+'</option>').join("")+'</select></td><td><button class="small-btn" data-delete-order="'+escapeHtml(o.id)+'">刪除</button></td></tr>').join("")||'<tr><td colspan="7">找不到符合條件的工單。</td></tr>';
 document.getElementById("orderCount").textContent="共 "+list.length+" 筆工單";
}
function renderCustomers(){
 const q=(document.getElementById("customerSearch")?.value||"").toLowerCase(),list=data.customers.filter(c=>[c.name,c.phone,c.plate,c.vehicle].join(" ").toLowerCase().includes(q));
 document.getElementById("customerCount").textContent="共 "+list.length+" 位客戶";
 document.getElementById("customerGrid").innerHTML=list.map(c=>'<article class="customer-card"><div class="customer-top"><span class="customer-avatar">'+escapeHtml(c.name.slice(0,1))+'</span><span><b>'+escapeHtml(c.name)+'</b><small>'+escapeHtml(c.phone)+'</small></span></div><div class="customer-detail"><span>車牌：<strong>'+escapeHtml(c.plate)+'</strong></span><span>車型：<strong>'+escapeHtml(c.vehicle)+'</strong></span><span>備註：'+escapeHtml(c.note||"—")+'</span></div></article>').join("")||'<p class="muted">沒有符合的客戶資料。</p>';
}
function renderParts(){
 const q=(document.getElementById("partSearch")?.value||"").toLowerCase(),f=document.getElementById("partFilter")?.value||"all",low=data.parts.filter(p=>p.stock<p.safe);
 const list=data.parts.filter(p=>(f==="all"||(f==="low"?p.stock<p.safe:p.stock>=p.safe))&&[p.id,p.name,p.category].join(" ").toLowerCase().includes(q));
 document.getElementById("partKinds").textContent=data.parts.length;document.getElementById("partUnits").textContent=data.parts.reduce((s,p)=>s+Number(p.stock),0);document.getElementById("partLow").textContent=low.length;
 document.getElementById("partsTable").innerHTML=list.map(p=>'<tr><td><b>'+escapeHtml(p.id)+'</b></td><td>'+escapeHtml(p.name)+'</td><td>'+escapeHtml(p.category)+'</td><td><b>'+p.stock+'</b></td><td>'+p.safe+'</td><td>'+money(p.price)+'</td><td>'+(p.stock<p.safe?'<span class="status wait">低庫存</span>':'<span class="status ready">正常</span>')+'</td><td><button class="small-btn" data-adjust="'+escapeHtml(p.id)+'">調整庫存</button></td></tr>').join("")||'<tr><td colspan="8">沒有符合的零件。</td></tr>';
}
function renderReports(){
 const done=data.orders.filter(o=>o.status==="已完成").length,pending=data.orders.filter(o=>o.status!=="已完成").length,total=data.orders.length,avg=total?Math.round(data.orders.reduce((s,o)=>s+Number(o.amount),0)/total):0;
 document.getElementById("reportTotal").textContent=total;document.getElementById("reportDone").textContent=done;document.getElementById("reportAverage").textContent=money(avg);document.getElementById("reportPending").textContent=pending;
 const statuses=["待檢修","施工中","待取車","已完成"];document.getElementById("statusBreakdown").innerHTML=statuses.map(s=>{const n=data.orders.filter(o=>o.status===s).length,pct=total?Math.round(n/total*100):0;return '<div class="breakdown-row"><span>'+s+'</span><div class="progress"><i style="width:'+pct+'%"></i></div><b>'+n+'</b></div>'}).join("");
}
function renderAll(){renderDashboard();renderOrders();renderCustomers();renderParts();renderReports()}
function showModal(type,extra={}){
 modalType=type;const fields=document.getElementById("modalFields"),title=document.getElementById("modalTitle");
 const input=(label,name,placeholder="",required=true,wide=false)=>'<label class="'+(wide?"wide":"")+'">'+label+'<input name="'+name+'" placeholder="'+placeholder+'" '+(required?"required":"")+'></label>';
 const select=(label,name,opts)=>'<label>'+label+'<select name="'+name+'">'+opts.map(x=>'<option>'+x+'</option>').join("")+'</select></label>';
 if(type==="order"){title.textContent="新增維修工單";fields.innerHTML=input("客戶姓名","name","例如：陳先生")+input("聯絡電話","phone","09xxxxxxxx")+input("車牌號碼","plate","例如：ABC-1234")+input("車型","vehicle","例如：Yamaha 勁戰")+input("維修項目","service","例如：更換握把、檢查煞車",true,true)+input("預估金額（元）","amount","例如：800")+select("目前狀態","status",["待檢修","施工中","待取車","已完成"])+input("預計交車時間","due","例如：今日 18:00",false,true)}
 if(type==="customer"){title.textContent="新增客戶資料";fields.innerHTML=input("客戶姓名","name","例如：陳先生")+input("聯絡電話","phone","09xxxxxxxx")+input("車牌號碼","plate","例如：ABC-1234")+input("車型","vehicle","例如：Yamaha 勁戰")+input("備註","note","維修偏好或注意事項",false,true)}
 if(type==="part"){title.textContent="新增零件";fields.innerHTML=input("零件編號","id","例如：PT-007")+input("零件名稱","name","例如：機車握把")+input("分類","category","例如：車身配件")+input("目前庫存","stock","數量")+input("安全庫存","safe","最低庫存")+input("單價（元）","price","金額")}
 if(type==="adjust"){title.textContent="調整零件庫存";fields.innerHTML='<p class="wide muted">零件：'+escapeHtml(extra.part.name)+'（目前 '+extra.part.stock+' 件）</p>'+select("調整方式","mode",["增加庫存","減少庫存"])+input("調整數量","quantity","輸入數量")}
 document.getElementById("modalBackdrop").classList.add("show");document.getElementById("modalBackdrop").setAttribute("aria-hidden","false");document.getElementById("modalForm").dataset.type=type;document.getElementById("modalForm").dataset.partId=extra.part?.id||"";
}
function closeModal(){document.getElementById("modalBackdrop").classList.remove("show");document.getElementById("modalBackdrop").setAttribute("aria-hidden","true")}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-page]");if(nav){go(nav.dataset.page);return}
 const goto=e.target.closest("[data-goto]");if(goto){go(goto.dataset.goto);return}
 const modal=e.target.closest("[data-modal]");if(modal){showModal(modal.dataset.modal);return}
 const del=e.target.closest("[data-delete-order]");if(del){if(confirm("確定刪除此筆工單？")){data.orders=data.orders.filter(o=>o.id!==del.dataset.deleteOrder);save();toast("工單已刪除")}return}
 const adjust=e.target.closest("[data-adjust]");if(adjust){const part=data.parts.find(p=>p.id===adjust.dataset.adjust);if(part)showModal("adjust",{part});return}
});
document.getElementById("modalClose").onclick=closeModal;document.getElementById("modalCancel").onclick=closeModal;document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
document.getElementById("modalForm").addEventListener("submit",e=>{
 e.preventDefault();const form=e.currentTarget,type=form.dataset.type,fd=new FormData(form),v=Object.fromEntries(fd.entries());
 if(type==="order"){const customer=data.customers.find(c=>c.plate.toLowerCase()===String(v.plate).toLowerCase());const id="MC-"+new Date().toISOString().slice(0,10).replaceAll("-","")+"-"+String(data.orders.length+1).padStart(2,"0");data.orders.unshift({id,name:v.name,phone:v.phone,plate:v.plate.toUpperCase(),vehicle:v.vehicle,service:v.service,amount:Number(v.amount),status:v.status,date:new Date().toISOString().slice(0,10),due:v.due||"待安排"});if(!customer)data.customers.push({name:v.name,phone:v.phone,plate:v.plate.toUpperCase(),vehicle:v.vehicle,note:"由維修工單新增"})}
 if(type==="customer")data.customers.push(v);
 if(type==="part"){if(data.parts.some(p=>p.id===v.id)){toast("零件編號已存在");return}data.parts.push({...v,stock:Number(v.stock),safe:Number(v.safe),price:Number(v.price)})}
 if(type==="adjust"){const p=data.parts.find(x=>x.id===form.dataset.partId);const n=Number(v.quantity);if(!p||!Number.isFinite(n)||n<=0){toast("請輸入正確數量");return}p.stock=Math.max(0,p.stock+(v.mode==="增加庫存"?n:-n))}
 save();closeModal();toast("資料已儲存");
});
document.getElementById("ordersTable").addEventListener("change",e=>{if(e.target.matches("[data-status]")){const o=data.orders.find(x=>x.id===e.target.dataset.status);if(o){o.status=e.target.value;save();toast("工單狀態已更新")}}});
["orderSearch","orderFilter"].forEach(id=>document.getElementById(id).addEventListener("input",renderOrders));
document.getElementById("customerSearch").addEventListener("input",renderCustomers);
["partSearch","partFilter"].forEach(id=>document.getElementById(id).addEventListener("input",renderParts));
document.getElementById("trackingForm").addEventListener("submit",e=>{e.preventDefault();const id=document.getElementById("trackingId").value.trim(),phone=document.getElementById("trackingPhone").value.trim(),o=data.orders.find(x=>x.id.toLowerCase()===id.toLowerCase()&&x.phone.replace(/\D/g,"").endsWith(phone));const el=document.getElementById("trackingResult");el.innerHTML=o?'<div class="result-card"><b>'+escapeHtml(o.id)+'　'+statusBadge(o.status)+'</b><p>車牌：'+escapeHtml(o.plate)+'<br>維修項目：'+escapeHtml(o.service)+'<br>預估金額：'+money(o.amount)+'<br>預計交車：'+escapeHtml(o.due)+'</p></div>':'<p class="muted">查無資料，請確認工單編號與手機末三碼。（示範資料：MC-20261207-01／168）</p>'});
document.getElementById("mobileMenu").onclick=()=>document.getElementById("sidebar").classList.toggle("open");
document.getElementById("today").textContent=new Intl.DateTimeFormat("zh-TW",{dateStyle:"medium"}).format(new Date());
renderAll();
