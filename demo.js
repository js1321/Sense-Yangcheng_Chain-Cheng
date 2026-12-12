// Chain Cheng V2 — browser-only teaching edition, using simulated box and shop records.
'use strict';
const $=id=>document.getElementById(id), key='chain-cheng.pages.v2';
const shop='湖畔示范蟹庄', storeNames=['湖畔示范蟹庄 · 巴城体验店','湖畔示范蟹庄 · 阳澄湖体验店'];
function seed(){return {boxes:[{id:'YC-001',batch:'秋日礼盒 · A01',pin:'826415',active:true,used:false,errors:0}],logs:[],reports:[],selected:0}}
function read(){try{return JSON.parse(localStorage.getItem(key))||seed()}catch{return seed()}}
let db=read(), tab='verify';
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{}}
function box(){return db.boxes[db.selected]}
function esc(v){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")}
function kv(k,v){return '<div class="cc-kv"><span class="k">'+esc(k)+'</span><span class="v">'+esc(v)+'</span></div>'}
function card(title,body){return '<section class="cc-card"><h3>'+esc(title)+'</h3>'+body+'</section>'}
function btn(id,title,alt=false){return '<button type="button" class="cc-btn '+(alt?'secondary':'')+'" id="'+id+'">'+title+'</button>'}
function eventLog(action){db.logs.unshift({id:box().id,action,time:new Date().toLocaleTimeString('zh-CN')});db.logs.length=Math.min(100,db.logs.length);save()}
function go(view){
 tab=view;document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-current',String(b.dataset.tab===view)));
 ({verify,merchant,admin,stores})[view]();window.scrollTo(0,0);
}
function verify(){
 const b=box();
 $('stage').innerHTML=card('礼盒身份验证',
 '<label for="box">模拟扫码 · 选择演示礼盒</label><select class="cc-input" id="box">'+db.boxes.map((x,i)=>'<option value="'+i+'" '+(i===db.selected?'selected':'')+'>'+x.id+' · '+esc(x.batch)+'</option>').join('')+'</select>'+
 kv('商户',shop)+kv('批次状态',b.active?'已登记 · 批次正常':'批次已暂停')+kv('产地（商户申报）','阳澄湖 · 未经官方核验')+
 '<div class="sample"><div>演示刮开码<br><b>'+b.pin+'</b></div><button class="mini" id="fill">填入示例</button></div>'+
 '<form id="check"><label for="pin">输入六位演示码</label><input id="pin" class="cc-input" maxlength="6" inputmode="numeric" autocomplete="off" placeholder="六位数字" required pattern="[0-9]{6}"><button class="cc-btn">验证礼盒身份</button></form>'+
 '<div id="result" role="status" aria-live="polite"></div><p class="cc-note">首次正确显示绿色，重复验证显示黄色，错误码显示红色。可在下方模拟服务暂不可用。</p>'+
 '<div class="cc-actions">'+btn('wrong','测试错误码',true)+btn('offline','模拟限流',true)+'</div>')+
 card('异常反馈','<select class="cc-input" aria-label="反馈类型" id="reason"><option>包装破损</option><option>验证码异常</option><option>信息不符</option></select>'+btn('report','提交模拟反馈',true)+'<div role="status" id="receipt" class="cc-note"></div>');
 $('box').onchange=e=>{db.selected=Number(e.target.value);save();verify()};
 $('fill').onclick=()=>{$('pin').value=b.pin;$('pin').focus()};
 function result(color,title,explain){
  $('result').innerHTML='<div class="cc-state '+color+'"><div class="t">'+title+'</div><div class="d">'+explain+'</div></div>';
  eventLog(title);$('result').scrollIntoView({block:'nearest'});
 }
 function check(pin){
  if(!b.active)return result('yellow','批次已暂停','请联系示范商户核实。');
  if(b.errors>=5)return result('red','模拟锁定','该码连续输错五次。请改用新礼盒或重置演示。');
  if(pin!==b.pin){b.errors++;return result('red','验证码错误',b.errors>=5?'演示码已锁定，请重置演示。':'请重新核对演示刮开码。')}
  b.errors=0;
  if(b.used)return result('yellow','验证码已使用','这是重复查验，请核实礼盒来源。');
  b.used=true;result('green','首次验证通过','示例身份码与刮开码匹配。此结果仅演示平台登记状态。')
 }
 $('check').onsubmit=e=>{e.preventDefault();check($('pin').value)};
 $('wrong').onclick=()=>{$('pin').value='000000';check('000000')};
 $('offline').onclick=()=>result('gray','暂时无法完成验证','模拟请求限流，本次操作不消耗验证码。');
 $('report').onclick=()=>{db.reports.unshift({id:b.id,reason:$('reason').value,done:false});eventLog('收到模拟反馈');$('receipt').textContent='已记录在当前浏览器，可切换到「平台管理」处理。'};
}
function merchant(){
 $('stage').innerHTML=card('商户工作台 · '+shop,kv('礼盒总数',db.boxes.length)+kv('已查验',db.boxes.filter(x=>x.used).length)+
 '<form id="create"><label for="name">新批次名称</label><input id="name" class="cc-input small" required maxlength="28" value="示范礼盒 '+(db.boxes.length+1)+'"><label for="qty">发码数量（1–10）</label><input id="qty" class="cc-input small" type="number" value="1" min="1" max="10" required><button class="cc-btn">创建批次并生成演示码</button><div id="hint" role="status"></div></form>')+
 db.boxes.map((x,i)=>card(x.batch,kv('礼盒身份码',x.id)+kv('演示刮开码',x.pin)+kv('状态',!x.active?'暂停':x.used?'已查验':'待查验')+'<div class="cc-actions">'+btn('open'+i,'模拟扫码')+btn('pause'+i,x.active?'暂停批次':'恢复批次',true)+'</div>')).reverse().join('');
 $('create').onsubmit=e=>{
  e.preventDefault();const batch=$('name').value.trim(),qty=Number($('qty').value);
  if(!batch||db.boxes.some(b=>b.batch===batch)){ $('hint').textContent='请填写新的批次名称。';return }
  if(db.boxes.length+qty>100){$('hint').textContent='演示最多 100 盒，可重置后继续。';return}
  for(let n=0;n<qty;n++){const id='YC-'+String(db.boxes.length+1).padStart(3,'0');db.boxes.push({id,batch,pin:String(100000+Math.floor(Math.random()*900000)),active:true,used:false,errors:0});db.selected=db.boxes.length-1;eventLog('创建礼盒')}
  merchant();$('hint').textContent='已生成 '+qty+' 个演示码。点击下方「模拟扫码」查验。';
 };
 db.boxes.forEach((x,i)=>{
  $('open'+i).onclick=()=>{db.selected=i;save();go('verify')};
  $('pause'+i).onclick=()=>{db.selected=i;const active=!x.active;db.boxes.filter(y=>y.batch===x.batch).forEach(y=>y.active=active);eventLog(active?'恢复批次':'暂停批次');merchant()};
 });
}
function admin(){
 $('stage').innerHTML=card('平台总览',kv('礼盒数',db.boxes.length)+kv('待处理反馈',db.reports.filter(r=>!r.done).length)+kv('已验证礼盒',db.boxes.filter(b=>b.used).length))+
 card('消费者反馈',db.reports.map((r,i)=>kv(r.id,r.reason)+(r.done?'<span class="cc-badge">已处理</span>':btn('handle'+i,'标记为已处理',true))).join('')||'暂无模拟反馈。')+
 card('操作记录 · 最近 100 条',db.logs.map(l=>kv(l.time+' · '+l.id,l.action)).join('')||'请先查验礼盒或创建批次。');
 db.reports.forEach((r,i)=>{if(!r.done)$('handle'+i).onclick=()=>{r.done=true;save();admin()}});
}
function stores(){
 $('stage').innerHTML=card('门店查询 · 虚构示例','<input type="search" class="cc-input small" id="query" aria-label="搜索门店" placeholder="搜索巴城或阳澄湖"><div id="matches"></div>'+btn('back','返回礼盒查验',true));
 $('query').oninput=()=>{$('matches').innerHTML=storeNames.filter(x=>x.includes($('query').value.trim())).map(x=>kv('示范店',x)).join('')||'没有匹配门店。'};$('query').oninput();$('back').onclick=()=>go('verify');
}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>go(b.dataset.tab));
$('stores').onclick=e=>{e.preventDefault();go('stores')};
$('resetDemo').onclick=()=>{if(confirm('清除本浏览器中的 V2 演示记录并重新开始？')){db=seed();save();go('verify')}};
go(tab);
