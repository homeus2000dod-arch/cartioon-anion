/* CARTIOON archive bag — seasonal updates and three-day additions */
(()=>{
  const KEY='cartioonArchiveSettings';
  const HOUR=60*60*1000;
  const seasons=[
    {id:'auto',name:'تلقائي حسب التقويم',emoji:'✨'},
    {id:'winter',name:'الشتاء',emoji:'❄️'},
    {id:'spring',name:'الربيع',emoji:'🌸'},
    {id:'summer',name:'الصيف',emoji:'☀️'},
    {id:'autumn',name:'الخريف',emoji:'🍂'},
    {id:'ramadan',name:'رمضان',emoji:'🌙'},
    {id:'eid',name:'العيد',emoji:'🎉'}
  ];
  const defaultSeason=()=>{
    const m=new Date().getMonth();
    return m===11||m<=1?'winter':m>=2&&m<=4?'spring':m>=5&&m<=7?'summer':'autumn';
  };
  const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}};
  const settings=read();
  const activeSeason=()=>settings.season&&settings.season!=='auto'?settings.season:defaultSeason();
  const season=()=>seasons.find(s=>s.id===activeSeason())||seasons[0];
  function decorateBrand(){
    const brand=document.querySelector('.brand');
    if(!brand)return;
    let mark=document.getElementById('archiveSeasonMark');
    if(!mark){mark=document.createElement('span');mark.id='archiveSeasonMark';mark.className='archive-season-mark';brand.append(mark)}
    mark.textContent=season().emoji;
    mark.title='الطابع الموسمي: '+season().name;
    mark.setAttribute('aria-label','الطابع الموسمي '+season().name);
  }
  const escText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function archivePage(){
    const root=document.querySelector('#app');
    if(!root)return;
    const cutoff=Date.now()-72*HOUR;
    const titles=typeof all==='function'?all():[];
    const customItems=titles.filter(x=>String(x.id).startsWith('custom-'));
    const recent=customItems.filter(x=>Number(x.createdAt)>=cutoff).sort((a,b)=>b.createdAt-a.createdAt);
    const saved=titles.filter(x=>typeof favorites!=='undefined'&&favorites.has(x.id));
    const active=season();
    const note=settings.note||'تابع الجديد في عالم CARTIOON-ANUON!';
    root.innerHTML=`<div class="page archive-page">
      <div class="page-toolbar"><button class="back-btn" data-route="home">← الرئيسية</button><span class="eyebrow">CARTIOON · ARCHIVE BAG</span></div>
      <header class="page-title archive-title"><span class="eyebrow">حقيبة المحفوظات الذكية</span><h1>كل جديدنا في مكان واحد <span>${active.emoji}</span></h1><p>التحديثات الموسمية، الإضافات الجديدة، وسجل ما أُضيف إلى مكتبتنا.</p></header>
      <section class="archive-season-card">
        <div class="archive-season-icon">${active.emoji}</div>
        <div class="archive-season-copy"><span class="eyebrow">التحديثات الموسمية</span><h2>${escText(active.name)} في CARTIOON</h2><p id="archiveSeasonNote">${escText(note)}</p><small>الزينة الموسمية بجانب الشعار تتغير وفق الموسم المختار.</small></div>
        <div class="archive-season-controls">
          <label for="archiveSeasonSelect">اختر الطابع الموسمي</label>
          <select id="archiveSeasonSelect">${seasons.map(s=>`<option value="${s.id}" ${(settings.season||'auto')===s.id?'selected':''}>${s.emoji} ${s.name}</option>`).join('')}</select>
          <input id="archiveSeasonNoteInput" maxlength="100" value="${escText(note)}" aria-label="رسالة الموسم">
          <button class="primary" id="saveArchiveSeason">حفظ التحديث الموسمي</button>
          <button class="soft-btn" id="resetArchiveSeason">العودة للتلقائي</button>
        </div>
      </section>
      <section class="section archive-section">
        <div class="section-head"><div><span class="eyebrow">NEW · 72 HOURS</span><h2>المضاف حديثًا</h2><p>يبقى هنا ثلاثة أيام، ثم يختفي من هذا القسم فقط ولا يُحذف من المكتبة.</p></div><span class="archive-count">${recent.length} إضافات نشطة</span></div>
        ${recent.length?`<div class="poster-grid archive-grid">${recent.map(x=>`<div class="archive-item">${poster(x)}<small>⏳ ${Math.max(1,Math.ceil((x.createdAt+72*HOUR-Date.now())/HOUR))} ساعة تقريبًا متبقية</small></div>`).join('')}</div>`:'<p class="empty archive-empty">لا توجد إضافات جديدة خلال آخر ثلاثة أيام. ترقّب جديدنا! ✨</p>'}
      </section>
      <section class="section archive-section">
        <div class="section-head"><div><span class="eyebrow">LIBRARY LOG</span><h2>سجل الإضافات</h2><p>أرشيف المحتوى الذي أُضيف، حتى بعد انتهاء ظهوره في «المضاف حديثًا».</p></div><span class="archive-count">${customItems.length} عنصرًا</span></div>
        ${customItems.length?`<div class="archive-log">${customItems.slice().sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)).map(x=>`<button class="archive-log-row" data-open="${escText(x.id)}"><span>🎬</span><span><strong>${escText(x.title)}</strong><small>${escText((typeof TYPE!=='undefined'&&TYPE[x.type])||'محتوى')} · ${x.createdAt?new Date(x.createdAt).toLocaleDateString('ar-EG'):'تاريخ غير متاح'}</small></span><b>فتح ←</b></button>`).join('')}</div>`:'<p class="empty">سيظهر هنا سجل المحتوى الذي تضيفه من لوحة الإضافة.</p>'}
      </section>
      <section class="section archive-section">
        <div class="section-head"><div><span class="eyebrow">YOUR COLLECTION</span><h2>المحفوظات المفضلة ♥</h2><p>اختصارات سريعة للأعمال التي حفظتها.</p></div><button class="soft-btn" data-route="favorites">كل المفضلة</button></div>
        ${saved.length?`<div class="poster-grid archive-grid">${saved.slice(0,6).map(x=>poster(x)).join('')}</div>`:'<p class="empty">لم تحفظ أعمالًا في المفضلة بعد.</p>'}
      </section>
      <section class="archive-smart-tip"><span>💡</span><div><strong>اقتراح ذكي</strong><p>يمكنك متابعة آخر ما شاهدته من «أكمل المشاهدة»، واستخدام البحث السريع للعثور على أي عنوان في الموقع.</p></div><button class="soft-btn" id="archiveSearchBtn">⌕ البحث الذكي</button></section>
      <p class="archive-storage-note">ملاحظة: إعداد الموسم والرسالة يُحفظان في هذا المتصفح حاليًا؛ لم تتم مزامنتهما مع جميع الزوار بعد.</p>
    </div>`;
    root.querySelector('#saveArchiveSeason').onclick=()=>{
      settings.season=root.querySelector('#archiveSeasonSelect').value;
      settings.note=root.querySelector('#archiveSeasonNoteInput').value.trim()||'تابع الجديد في عالم CARTIOON-ANUON!';
      localStorage.setItem(KEY,JSON.stringify(settings));decorateBrand();archivePage();if(typeof notify==='function')notify('تم حفظ التحديث الموسمي على هذا الجهاز');
    };
    root.querySelector('#resetArchiveSeason').onclick=()=>{
      settings.season='auto';settings.note='تابع الجديد في عالم CARTIOON-ANUON!';
      localStorage.setItem(KEY,JSON.stringify(settings));decorateBrand();archivePage();if(typeof notify==='function')notify('عاد الموسم إلى الوضع التلقائي');
    };
    root.querySelector('#archiveSearchBtn').onclick=()=>{const b=document.querySelector('#commandBtn');if(b)b.click();else location.hash='home'};
  }
  function handleRoute(){if(location.hash==='#archive')archivePage();decorateBrand()}
  document.addEventListener('DOMContentLoaded',()=>{
    const brand=document.querySelector('.brand');
    if(brand&&!document.querySelector('#archiveBagBtn')){
      const btn=document.createElement('a');btn.id='archiveBagBtn';btn.className='outline archive-bag-link';btn.href='#archive';btn.textContent='🗂 الحقيبة';btn.setAttribute('aria-label','فتح حقيبة المحفوظات');document.querySelector('.header-actions')?.append(btn);
    }
    decorateBrand();
  });
  window.addEventListener('hashchange',handleRoute);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',handleRoute,{once:true});else handleRoute();
})();