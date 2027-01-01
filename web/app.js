(() => {
  const db=firebase.firestore(), auth=firebase.auth();
  const SUPABASE_URL="https://fucfpxtwlptoxnfxhavm.supabase.co";
  const SUPABASE_KEY="sb_publishable_ICVgVaO2-vO7_SV9kldm1g_BVSLPQDT";
  const $=id=>document.getElementById(id);
  const S={user:null,app:null,student:null,page:"home",lang:"ar",admin:false};
  const t=(a,f)=>S.lang==="ar"?a:f;
  const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const money=n=>new Intl.NumberFormat("fr-FR").format(Number(n||0))+" دج";
  const css=document.createElement("style");
  css.textContent="#cdzApp{display:grid;grid-template-columns:220px 1fr;gap:16px;margin-top:20px}#cdzSide{background:#102a43;border-radius:16px;padding:10px;height:max-content;position:sticky;top:12px}#cdzSide button{display:block;width:100%;text-align:start;border:0;background:transparent;color:#e5edf2;padding:12px;border-radius:9px;font-weight:bold}#cdzSide button.active,#cdzSide button:hover{background:#ffffff20;color:#f0c66e}#cdzMain{min-width:0}.cdz-title{color:#102a43;margin:0 0 5px}.cdz-sub{font-size:13px;color:#667b8a;line-height:1.7}.cdz-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}.cdz-box,.cdz-item{background:white;border:1px solid #e2e9ef;border-radius:14px;padding:16px;margin-bottom:12px}.cdz-box h3,.cdz-item h4{margin:0 0 8px;color:#102a43}.cdz-btn{border:0;border-radius:9px;padding:10px 13px;background:#102a43;color:white;font-weight:bold;cursor:pointer}.cdz-btn.alt{background:#edf4f7;color:#24556a}.cdz-btn.red{background:#b42318}.cdz-field{display:grid;gap:6px;margin:10px 0}.cdz-field label{font-size:13px;font-weight:bold}.cdz-field input,.cdz-field textarea,.cdz-field select{width:100%;padding:11px;border:1px solid #cfdae2;border-radius:9px;font:inherit;background:#fbfcfd}.cdz-field textarea{min-height:80px}.cdz-empty{padding:20px;text-align:center;color:#667b8a;background:#f7fafc;border:1px dashed #ccd8e0;border-radius:12px}.cdz-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.cdz-pill{font-size:11px;padding:4px 8px;background:#fff4d8;color:#755519;border-radius:20px}.cdz-cardface{max-width:500px;margin:10px auto;background:linear-gradient(130deg,#102a43,#176b87);color:white;border-radius:18px;padding:24px;box-shadow:0 14px 30px #102a4325}.cdz-cardface .gold{color:#f0c66e}.cdz-cardface .name{font-size:24px;font-weight:bold;margin:25px 0 5px}.cdz-service{font:inherit;border-radius:14px;transition:transform .15s,border-color .15s}.cdz-service:hover{transform:translateY(-2px);border-color:#176b87}.cdz-service h4{margin:0 0 6px}.cdz-service:focus-visible,.cdz-btn:focus-visible,#cdzSide button:focus-visible{outline:3px solid #d5a84f;outline-offset:2px}@media(max-width:700px){#cdzApp{grid-template-columns:1fr}#cdzSide{position:static;display:flex;overflow:auto;gap:4px}#cdzSide button{white-space:nowrap;width:auto;flex:0 0 auto;padding:10px}}";
  document.head.appendChild(css);
  const nav=[["home","⌂","الرئيسية","Accueil"],["services","✦","الخدمات الجامعية","Services universitaires"],["card","▣","بطاقتي","Ma carte"],["market","▤","السوق الجامعي","Marché"],["lost","⌕","المفقودات","Objets perdus"],["library","▥","المكتبة","Bibliothèque"],["news","◉","أخبار الجامعة","Actualités"],["timetable","▦","جدول التوقيت","Emploi du temps"],["exams","🗓","رزنامة الامتحانات","Examens"],["messages","✉","محادثاتي","Messages"],["notifications","♧","الإشعارات","Notifications"],["profile","♙","ملفي الشخصي","Mon profil"]];
  function mount(){
    const home=$("homeView");if(!home||$("cdzApp"))return;
    home.querySelector(".hero")?.classList.add("hidden");home.querySelector(".panel")?.classList.add("hidden");home.querySelector(".grid")?.classList.add("hidden");
    const shell=document.createElement("div");shell.id="cdzApp";shell.innerHTML='<nav id="cdzSide"></nav><section id="cdzMain"></section>';home.appendChild(shell);render("home");
  }
  function navDraw(){const n=$("cdzSide");if(!n)return;n.innerHTML=nav.map(x=>'<button class="'+(S.page===x[0]?"active":"")+'" data-page="'+x[0]+'">'+x[1]+'　'+(S.lang==="ar"?x[2]:x[3])+'</button>').join("");n.querySelectorAll("[data-page]").forEach(b=>b.onclick=()=>render(b.dataset.page));}
  function head(a,f,sub){return '<div style="margin-bottom:15px"><h2 class="cdz-title">'+t(a,f)+'</h2>'+(sub?'<div class="cdz-sub">'+sub+'</div>':"")+'</div>';}
  function msg(a,f){const m=document.createElement("div");m.className="cdz-box";m.textContent=t(a,f);$("cdzMain").prepend(m);setTimeout(()=>m.remove(),4000);}
  function render(p){S.page=p;navDraw();if(!$("cdzMain"))return;({home:home,card:card,profile:profile,market:market,lost:lost,library:library,news:news,messages:messages,notifications:notifications,timetable:timetable,exams:exams,services:services}[p]||home)();}
  function home(){const a=S.app||{},s=S.student||{};$("cdzMain").innerHTML=head("مرحبًا بك في Campus DZ","Bienvenue sur Campus DZ",esc(a.universityName||""))+'<div class="cdz-grid"><div class="cdz-box"><div class="cdz-sub">'+t("الطالب","Étudiant")+'</div><h3>'+esc([s.firstName,s.lastName].filter(Boolean).join(" ")||"—")+'</h3><div class="cdz-sub">'+esc(s.major||"")+'</div></div><div class="cdz-box"><div class="cdz-sub">'+t("الرقم الجامعي","Matricule")+'</div><h3>'+esc(a.studentNumber||S.user.email.split("@")[0])+'</h3></div><div class="cdz-box"><div class="cdz-sub">'+t("حالة الحساب","État du compte")+'</div><h3>'+t("معتمد","Approuvé")+'</h3></div></div><div class="cdz-box" style="margin-top:12px"><h3>'+t("خدماتك الجامعية في مكان واحد","Vos services universitaires en un seul espace")+'</h3><div class="cdz-sub">'+t("استعمل القائمة للوصول إلى البطاقة الرقمية والسوق والمكتبة والمفقودات وأخبار الجامعة.","Utilisez le menu pour accéder à votre carte, au marché, à la bibliothèque et aux actualités.")+'</div></div>';}
  function card(){const a=S.app||{},s=S.student||{};$("cdzMain").innerHTML=head("البطاقة الجامعية الرقمية","Carte universitaire numérique")+'<div class="cdz-cardface"><div style="display:flex;justify-content:space-between"><div><b>Campus DZ</b><div class="gold">'+t("بطاقة الطالب","Carte étudiant")+'</div></div><div style="font-size:32px">🎓</div></div><div class="name">'+esc([s.firstName,s.lastName].filter(Boolean).join(" ")||"—")+'</div><div class="gold">'+esc(s.major||"")+'</div><div class="cdz-grid" style="margin-top:20px"><div><div class="gold">'+t("الرقم الجامعي","Matricule")+'</div><b>'+esc(a.studentNumber||S.user.email.split("@")[0])+'</b></div><div><div class="gold">'+t("الجامعة","Université")+'</div><b>'+esc(a.universityName||"—")+'</b></div></div><hr style="border-color:#ffffff40;margin-top:20px"><small>CAMPUS DZ · DIGITAL STUDENT ID</small></div><p class="cdz-sub" style="text-align:center">'+t("معاينة رقمية لبيانات الحساب وليست بديلاً عن البطاقة الرسمية.","Aperçu numérique, ne remplace pas la carte officielle.")+'</p>';}
  function profile(){const s=S.student||{},a=S.app||{};$("cdzMain").innerHTML=head("ملفي الشخصي","Mon profil")+'<div class="cdz-box"><div class="cdz-field"><label>'+t("الاسم","Prénom")+'</label><input id="pf1" value="'+esc(s.firstName)+'" '+(s.status==="approved"?"disabled":"")+'></div><div class="cdz-field"><label>'+t("اللقب","Nom")+'</label><input id="pf2" value="'+esc(s.lastName)+'" '+(s.status==="approved"?"disabled":"")+'></div><div class="cdz-field"><label>'+t("التخصص","Spécialité")+'</label><input id="pf3" value="'+esc(s.major)+'" '+(s.status==="approved"?"disabled":"")+'></div><div class="cdz-field"><label>'+t("الجامعة","Université")+'</label><input disabled value="'+esc(a.universityName)+'"></div>'+(s.status==="approved"?'<div class="cdz-sub">'+t("البيانات المعتمدة لا يعدلها إلا المدير.","Les données validées ne peuvent être modifiées que par l’administration.")+'</div>':'<button class="cdz-btn" id="savePf">'+t("حفظ","Enregistrer")+'</button>')+'</div>';
    $("savePf")?.addEventListener("click",async()=>{try{const q=await db.collection("students").where("uid","==",S.user.uid).limit(1).get();if(q.empty)throw 0;const firstName=$("pf1").value.trim(),lastName=$("pf2").value.trim(),major=$("pf3").value.trim();if(!firstName||!lastName||!major)throw 0;await q.docs[0].ref.update({firstName,lastName,major});S.student={...s,firstName,lastName,major};msg("تم حفظ التعديلات.","Modifications enregistrées.");}catch(e){msg("تعذر الحفظ. تحقق من صلاحيات Firestore.","Enregistrement impossible. Vérifiez les règles Firestore.");}});}
  async function university(){if(!S.app){const a=await db.collection("studentApplications").doc(S.user.uid).get();S.app=a.data()||{};}return S.app.universityId;}
  async function market(){const main=$("cdzMain");main.innerHTML=head("السوق الجامعي","Marché universitaire",t("الإعلانات المقبولة في جامعتك. الإعلانات الجديدة تمرّ على مراجعة الإدارة.","Annonces approuvées de votre université. Les nouvelles annonces sont modérées."))+'<div class="cdz-box"><h3>'+t("إضافة إعلان","Nouvelle annonce")+'</h3><div class="cdz-field"><label>'+t("العنوان","Titre")+'</label><input id="mt" maxlength="80"></div><div class="cdz-field"><label>'+t("الوصف","Description")+'</label><textarea id="md" maxlength="500"></textarea></div><div class="cdz-grid"><div class="cdz-field"><label>'+t("الصنف","Catégorie")+'</label><select id="mc"><option value="books">كتب / Livres</option><option value="electronics">إلكترونيات / Électronique</option><option value="supplies">مستلزمات / Fournitures</option><option value="other">أخرى / Autre</option></select></div><div class="cdz-field"><label>'+t("نوع العرض","Type")+'</label><select id="mtype"><option value="sale">بيع / Vente</option><option value="exchange">تبادل / Échange</option><option value="rent">كراء / Location</option><option value="free">مجاني / Gratuit</option></select></div><div class="cdz-field"><label>'+t("السعر بالدينار","Prix DZD")+'</label><input id="mp" type="number" min="0"></div><div class="cdz-field"><label>'+t("الحالة","État")+'</label><select id="mcond"><option value="new">جديد / Neuf</option><option value="good">جيد / Bon</option><option value="used">مستعمل / Occasion</option></select></div></div><button class="cdz-btn" id="msend">'+t("إرسال للمراجعة","Envoyer pour modération")+'</button></div><div class="cdz-box"><h3>'+t("إعلانات السوق","Annonces")+'</h3><div id="mrows" class="cdz-sub">'+t("جارٍ التحميل…","Chargement…")+'</div></div>';
    $("msend").onclick=async()=>{const title=$("mt").value.trim(),description=$("md").value.trim(),dealType=$("mtype").value,price=Number($("mp").value||0);if(!title||!description||(["sale","rent"].includes(dealType)&&price<=0))return msg("تحقق من بيانات الإعلان والسعر.","Vérifiez le titre, la description et le prix.");try{const universityId=await university();await db.collection("marketListings").add({universityId,universityName:S.app.universityName||"",ownerUid:S.user.uid,title,description,category:$("mc").value,dealType,price,condition:$("mcond").value,status:"pending",availabilityStatus:"available",createdAt:firebase.firestore.FieldValue.serverTimestamp()});msg("تم إرسال الإعلان للمراجعة.","Annonce envoyée pour modération.");$("mt").value="";$("md").value="";await loadMarket();}catch(e){msg("تعذر الإرسال. تأكد من اعتماد الحساب والصلاحيات.","Envoi impossible. Vérifiez l’approbation et les autorisations.");}};
    await loadMarket();}
  async function loadMarket(){
 const el=$("mrows");if(!el)return;
 try{const univ=await university(),uid=S.user.uid;
 const a=await db.collection("marketListings").where("universityId","==",univ).where("status","==","approved").get();
 const b=await db.collection("marketListings").where("universityId","==",univ).where("ownerUid","==",uid).get();
 const rows=[...a.docs,...b.docs.filter(d=>d.data().status!=="approved")];
 el.innerHTML=rows.length?rows.map(d=>{const x=d.data(),own=x.ownerUid===uid;
 return '<article class="cdz-item"><h4>'+esc(x.title)+' <span class="cdz-pill">'+esc(x.status)+'</span></h4><div class="cdz-sub">'+esc(x.description)+'</div><b>'+money(x.price)+'</b>'+(own?"":'<div class="cdz-actions"><button class="cdz-btn" data-contact-listing="'+esc(d.id)+'">'+t("تواصل مع صاحب الإعلان","Contacter le vendeur")+'</button></div>')+'</article>';}).join(""):'<div class="cdz-empty">'+t("لا توجد إعلانات حاليًا.","Aucune annonce.")+'</div>';
 el.querySelectorAll("[data-contact-listing]").forEach(b=>b.onclick=()=>startMarketChat(b.dataset.contactListing));
 }catch(e){el.innerHTML='<div class="cdz-empty">'+t("تعذر تحميل السوق؛ تحقق من قواعد Firestore.","Chargement impossible; vérifiez Firestore.")+'</div>';}
}
  async function lost(){const main=$("cdzMain");main.innerHTML=head("المفقودات والموجودات","Objets perdus et trouvés",t("البلاغات تظهر بعد موافقة الإدارة.","Les signalements sont publiés après validation."))+'<div class="cdz-box"><h3>'+t("إضافة بلاغ","Nouveau signalement")+'</h3><div class="cdz-grid"><div class="cdz-field"><label>'+t("النوع","Type")+'</label><select id="lt"><option value="lost">'+t("مفقود","Perdu")+'</option><option value="found">'+t("تم العثور عليه","Trouvé")+'</option></select></div><div class="cdz-field"><label>'+t("اسم الغرض","Objet")+'</label><input id="ln" maxlength="70"></div></div><div class="cdz-field"><label>'+t("الوصف","Description")+'</label><textarea id="ld" maxlength="300"></textarea></div><div class="cdz-grid"><div class="cdz-field"><label>'+t("المكان","Lieu")+'</label><input id="ll" maxlength="100"></div><div class="cdz-field"><label>'+t("التاريخ","Date")+'</label><input id="ldate" type="date"></div></div><button class="cdz-btn" id="lsend">'+t("إرسال البلاغ","Envoyer")+'</button></div><div class="cdz-box"><h3>'+t("البلاغات المنشورة","Signalements publiés")+'</h3><div id="lrows" class="cdz-sub">'+t("جارٍ التحميل…","Chargement…")+'</div></div>';
    $("lsend").onclick=async()=>{const itemName=$("ln").value.trim(),description=$("ld").value.trim(),location=$("ll").value.trim();if(!itemName||!description||!location)return msg("يرجى ملء الحقول.","Veuillez remplir les champs.");try{const universityId=await university();await db.collection("lostFoundReports").add({universityId,universityName:S.app.universityName||"",ownerUid:S.user.uid,type:$("lt").value,itemName,description,location,eventDate:$("ldate").value,status:"pending",createdAt:firebase.firestore.FieldValue.serverTimestamp()});msg("تم إرسال البلاغ للمراجعة.","Signalement envoyé.");await loadLost();}catch(e){msg("تعذر إرسال البلاغ. تحقق من الحساب والصلاحيات.","Envoi impossible. Vérifiez le compte et les règles.");}};await loadLost();}
  async function loadLost(){const el=$("lrows");if(!el)return;try{const univ=await university(),snap=await db.collection("lostFoundReports").where("universityId","==",univ).where("status","==","approved").get();el.innerHTML=snap.empty?'<div class="cdz-empty">'+t("لا توجد بلاغات منشورة.","Aucun signalement.")+'</div>':snap.docs.map(d=>'<article class="cdz-item"><h4>'+esc(d.data().itemName)+' <span class="cdz-pill">'+(d.data().type==="lost"?t("مفقود","Perdu"):t("موجود","Trouvé"))+'</span></h4><div class="cdz-sub">'+esc(d.data().description)+'</div><div class="cdz-sub">'+t("المكان: ","Lieu : ")+esc(d.data().location)+'</div></article>').join("");}catch(e){el.innerHTML='<div class="cdz-empty">'+t("تعذر تحميل البلاغات؛ تحقق من قواعد Firestore.","Chargement impossible; vérifiez Firestore.")+'</div>';}}
  async function libApi(url,opts){const token=await S.user.getIdToken(true),r=await fetch(SUPABASE_URL+"/functions/v1/library-api"+url,{...opts,headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+token,...(opts&&opts.headers||{})}});const d=await r.json();if(!r.ok||d.ok===false)throw Error("library");return d;}
  async function library(){const main=$("cdzMain");main.innerHTML=head("المكتبة الجامعية","Bibliothèque universitaire",t("الملفات التعليمية المعتمدة. رفع الملفات يمر عبر خدمة المكتبة في Supabase.","Documents approuvés. Les dépôts passent par le service Supabase."))+'<div class="cdz-box"><div class="cdz-grid"><div class="cdz-field"><label>'+t("التخصص","Spécialité")+'</label><input id="lspec"></div><div class="cdz-field"><label>'+t("المقياس","Module")+'</label><input id="lmod"></div><div class="cdz-field"><label>'+t("السنة","Année")+'</label><input id="lyear"></div><div class="cdz-field"><label>'+t("السداسي","Semestre")+'</label><select id="lsem"><option value="">—</option><option value="1">1</option><option value="2">2</option></select></div></div><button class="cdz-btn" id="lsearch">'+t("بحث","Rechercher")+'</button></div><div class="cdz-box"><h3>'+t("الملفات المتاحة","Documents disponibles")+'</h3><div id="librows" class="cdz-sub">'+t("جارٍ التحميل…","Chargement…")+'</div></div><div class="cdz-box"><h3>'+t("رفع ملف PDF","Déposer un PDF")+'</h3><div class="cdz-sub">'+t("PDF فقط، حتى 20 ميغابايت، ويخضع للمراجعة.","PDF uniquement, 20 Mo maximum, avec modération.")+'</div><div class="cdz-field"><label>'+t("العنوان","Titre")+'</label><input id="libtitle"></div><div class="cdz-field"><label>'+t("الوصف","Description")+'</label><textarea id="libdesc"></textarea></div><div class="cdz-field"><label>PDF</label><input id="libfile" type="file" accept="application/pdf"></div><button class="cdz-btn" id="libup">'+t("إرسال للمراجعة","Envoyer pour modération")+'</button></div>';
    $("lsearch").onclick=loadLibrary;$("libup").onclick=uploadLibrary;await loadLibrary();}
  async function loadLibrary(){const el=$("librows");if(!el)return;try{const p=new URLSearchParams({action:"list"});[["lspec","specialty"],["lmod","module"],["lyear","study_year"],["lsem","semester"]].forEach(x=>{const v=$(x[0]).value.trim();if(v)p.set(x[1],v);});const d=await libApi("?"+p.toString()),rows=d.items||d.files||[];el.innerHTML=rows.length?rows.map(x=>'<article class="cdz-item"><h4>'+esc(x.title||x.filename||"Document")+'</h4><div class="cdz-sub">'+esc(x.description||"")+'</div><button class="cdz-btn alt" data-file="'+esc(x.id||x.file_id||"")+'">'+t("فتح PDF","Ouvrir PDF")+'</button></article>').join(""):'<div class="cdz-empty">'+t("لا توجد ملفات مطابقة.","Aucun document.")+'</div>';el.querySelectorAll("[data-file]").forEach(b=>b.onclick=async()=>{try{const x=await libApi("?action=download&file_id="+encodeURIComponent(b.dataset.file));if(x.url)window.open(x.url,"_blank","noopener");}catch(e){msg("تعذر فتح الملف.","Impossible d’ouvrir le PDF.");}});}catch(e){el.innerHTML='<div class="cdz-empty">'+t("تعذر الاتصال بخدمة المكتبة. تحقق من نشر library-api وإعدادات CORS.","Service indisponible. Vérifiez library-api et CORS.")+'</div>';}}
  async function uploadLibrary(){const f=$("libfile").files[0];if(!f||f.type!=="application/pdf"||f.size>20*1024*1024)return msg("اختر PDF لا يتجاوز 20 ميغابايت.","Choisissez un PDF de moins de 20 Mo.");const b=$("libup");b.disabled=true;try{const form=new FormData();form.append("title",$("libtitle").value.trim());form.append("description",$("libdesc").value.trim());form.append("specialty",$("lspec").value.trim());form.append("study_year",$("lyear").value.trim());form.append("semester",$("lsem").value);form.append("module",$("lmod").value.trim());form.append("category","course");form.append("file",f,f.name);const token=await S.user.getIdToken(true),r=await fetch(SUPABASE_URL+"/functions/v1/library-api?action=upload",{method:"POST",headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+token},body:form});if(!r.ok)throw Error("upload");msg("تم إرسال الملف للمراجعة.","Document envoyé pour modération.");$("libfile").value="";}catch(e){msg("فشل الرفع. تحقق من خدمة المكتبة وصلاحيات الحساب.","Échec du dépôt. Vérifiez le service et les autorisations.");}finally{b.disabled=false;}}

  let activeMarketChatId="",marketChatUnsub=null,marketMessagesUnsub=null,noticeUnsub=null;
  function stopLive(ref){if(ref){try{ref();}catch(e){}}}
  function marketChatList(){
    const el=$("marketChatRows");if(!el)return;
    el.innerHTML='<div class="cdz-empty">'+t("جارٍ تحميل المحادثات…","Chargement…")+'</div>';
    const uid=S.user.uid;
    const q1=db.collection("marketChats").where("buyerUid","==",uid).get();
    const q2=db.collection("marketChats").where("sellerUid","==",uid).get();
    Promise.all([q1,q2]).then(ss=>{
      const map=new Map();ss.forEach(s=>s.docs.forEach(d=>map.set(d.id,{id:d.id,...d.data()})));
      const rows=[...map.values()].sort((a,b)=>(b.updatedAt?.seconds||0)-(a.updatedAt?.seconds||0));
      el.innerHTML=rows.length?rows.map(x=>{
        const other=x.buyerUid===uid?(x.sellerName||t("البائع","Vendeur")):(x.buyerName||t("المشتري","Acheteur"));
        return '<button class="cdz-item" style="width:100%;text-align:start" data-open-market-chat="'+esc(x.id)+'"><b>'+esc(other)+'</b><div class="cdz-sub">'+esc(x.listingTitle||t("إعلان السوق","Annonce"))+' · '+esc(x.lastMessage||t("ابدأ المحادثة","Commencer la conversation"))+'</div></button>';
      }).join(""):'<div class="cdz-empty">'+t("لا توجد محادثات سوق بعد. افتح إعلانًا للتواصل مع صاحبه.","Aucune conversation. Ouvrez une annonce pour contacter son propriétaire.")+'</div>';
      el.querySelectorAll("[data-open-market-chat]").forEach(b=>b.onclick=()=>openMarketChat(b.dataset.openMarketChat));
    }).catch(()=>el.innerHTML='<div class="cdz-empty">'+t("تعذر تحميل المحادثات. تحقق من قواعد Firestore.","Impossible de charger les conversations. Vérifiez Firestore.")+'</div>');
  }
  function openMarketChat(id){
    activeMarketChatId=id;stopLive(marketMessagesUnsub);
    const panel=$("marketChatView");if(panel)panel.hidden=false;
    const doc=db.collection("marketChats").doc(id);
    doc.get().then(s=>{if(!s.exists)throw Error("missing");const d=s.data(),uid=S.user.uid;
      if(d.buyerUid!==uid&&d.sellerUid!==uid)throw Error("forbidden");
      $("marketChatTitle").textContent=d.listingTitle||t("محادثة السوق","Conversation du marché");
      marketMessagesUnsub=doc.collection("messages").orderBy("createdAt","asc").limit(150).onSnapshot(snap=>{
        const box=$("marketMessages");if(!box)return;
        box.innerHTML=snap.empty?'<div class="cdz-empty">'+t("ابدأ المحادثة برسالة قصيرة.","Commencez par un message.")+'</div>':snap.docs.map(m=>{const x=m.data(),mine=x.senderUid===uid;return '<div style="display:flex;justify-content:'+(mine?"flex-start":"flex-end")+'"><div class="cdz-item" style="max-width:82%;background:'+(mine?"#e8f1fa":"#fff")+'"><div>'+esc(x.text||"")+'</div><div class="cdz-sub">'+(x.createdAt?.toDate?x.createdAt.toDate().toLocaleString():"")+'</div></div></div>';}).join("");
        box.scrollTop=box.scrollHeight;
      },()=>{$("marketMessages").innerHTML='<div class="cdz-empty">'+t("تعذر تحميل الرسائل.","Impossible de charger les messages.")+'</div>';});
    }).catch(()=>msg("لا يمكن فتح هذه المحادثة.","Impossible d’ouvrir cette conversation."));
  }
  async function sendMarketMessage(){
    const input=$("marketMessageInput"),btn=$("marketMessageSend"),textValue=input.value.trim();
    if(!activeMarketChatId||!textValue)return;
    if(textValue.length>1000)return msg("الرسالة طويلة جدًا.","Message trop long.");
    btn.disabled=true;
    try{
      const ref=db.collection("marketChats").doc(activeMarketChatId),snap=await ref.get();
      if(!snap.exists)throw Error("missing");const d=snap.data(),uid=S.user.uid;
      if(d.buyerUid!==uid&&d.sellerUid!==uid)throw Error("forbidden");
      await ref.collection("messages").add({senderUid:uid,text:textValue,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
      await ref.update({lastMessage:textValue,updatedAt:firebase.firestore.FieldValue.serverTimestamp()});
      input.value="";
    }catch(e){msg("تعذر إرسال الرسالة. تحقق من قواعد Firestore.","Envoi impossible. Vérifiez Firestore.");}
    finally{btn.disabled=false;}
  }
  async function startMarketChat(listing){
    try{
      const uid=S.user.uid,ref=db.collection("marketListings").doc(listing),snap=await ref.get();
      if(!snap.exists)throw Error("missing");const x=snap.data();
      if(x.ownerUid===uid)return msg("هذا إعلانك أنت.","C’est votre annonce.");
      if(x.status!=="approved"||(x.availabilityStatus||"available")!=="available")throw Error("unavailable");
      const [a,b]=await Promise.all([
        db.collection("marketChats").where("listingId","==",listing).where("buyerUid","==",uid).limit(1).get(),
        db.collection("marketChats").where("listingId","==",listing).where("sellerUid","==",uid).limit(1).get()
      ]);
      let chat=!a.empty?a.docs[0]:!b.empty?b.docs[0]:null;
      if(!chat){
        const seller=await db.collection("students").where("uid","==",x.ownerUid).limit(1).get();
        const buyer= S.student||{};
        const sellerData=seller.empty?{}:seller.docs[0].data();
        const newRef=db.collection("marketChats").doc();
        await newRef.set({listingId:listing,listingTitle:x.title||"",buyerUid:uid,sellerUid:x.ownerUid,buyerName:[buyer.firstName,buyer.lastName].filter(Boolean).join(" "),sellerName:[sellerData.firstName,sellerData.lastName].filter(Boolean).join(" "),lastMessage:"",createdAt:firebase.firestore.FieldValue.serverTimestamp(),updatedAt:firebase.firestore.FieldValue.serverTimestamp()});
        chat={id:newRef.id};
      }
      render("messages");setTimeout(()=>openMarketChat(chat.id),0);
    }catch(e){msg("تعذر بدء المحادثة. تحقق من صلاحيات Firestore.","Impossible de démarrer la conversation. Vérifiez Firestore.");}
  }
  function messages(){
    stopLive(marketChatUnsub);stopLive(marketMessagesUnsub);activeMarketChatId="";
    $("cdzMain").innerHTML=head("محادثاتي","Mes conversations",t("محادثات السوق الخاصة بين الطلبة.","Conversations privées du marché entre étudiants."))+
      '<div class="cdz-box"><div class="cdz-actions"><button class="cdz-btn alt" id="refreshMarketChats">'+t("تحديث","Actualiser")+'</button></div><div id="marketChatRows" class="cdz-list"></div></div>'+
      '<div class="cdz-box" id="marketChatView" hidden><div class="cdz-head"><h3 id="marketChatTitle"></h3><button class="cdz-btn alt" id="closeMarketChat">'+t("إغلاق","Fermer")+'</button></div><div id="marketMessages" style="height:300px;overflow:auto"></div><div class="cdz-actions"><input id="marketMessageInput" maxlength="1000" placeholder="'+t("اكتب رسالة…","Écrire un message…")+'" style="flex:1;min-width:0;border:1px solid #cfdae2;border-radius:9px;padding:11px"><button class="cdz-btn" id="marketMessageSend">'+t("إرسال","Envoyer")+'</button></div></div>';
    $("refreshMarketChats").onclick=marketChatList;$("closeMarketChat").onclick=()=>{stopLive(marketMessagesUnsub);$("marketChatView").hidden=true;};
    $("marketMessageSend").onclick=sendMarketMessage;$("marketMessageInput").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();sendMarketMessage();}};
    marketChatList();
  }
  function notifications(){
    stopLive(noticeUnsub);
    $("cdzMain").innerHTML=head("الإشعارات","Notifications",t("تنبيهات مرتبطة بحسابك الجامعي.","Notifications liées à votre compte étudiant."))+'<div class="cdz-box"><div class="cdz-actions"><button class="cdz-btn alt" id="refreshNotices">'+t("تحديث","Actualiser")+'</button></div><div id="noticeRows" class="cdz-list">'+t("جارٍ التحميل…","Chargement…")+'</div></div>';
    const el=$("noticeRows");
    try{
      noticeUnsub=db.collection("notifications").where("userId","==",S.user.uid).limit(100).onSnapshot(snap=>{
        const rows=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
        el.innerHTML=rows.length?rows.map(x=>'<article class="cdz-item"><h4>'+esc(x.title||t("إشعار Campus DZ","Notification Campus DZ"))+'</h4><div class="cdz-sub">'+esc(x.body||x.message||"")+'</div><div class="cdz-sub">'+(x.createdAt?.toDate?x.createdAt.toDate().toLocaleString():"")+'</div></article>').join(""):'<div class="cdz-empty">'+t("لا توجد إشعارات حاليًا.","Aucune notification pour le moment.")+'</div>';
      },()=>{el.innerHTML='<div class="cdz-empty">'+t("تعذر تحميل الإشعارات؛ قد تختلف تسمية حقل المستلم في قاعدة البيانات.","Impossible de charger les notifications. Vérifiez le champ destinataire.")+'</div>';});
    }catch(e){el.textContent=t("تعذر تحميل الإشعارات.","Impossible de charger les notifications.");}
    $("refreshNotices").onclick=()=>render("notifications");
  }


  const DAYS_AR=["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس"];
  const DAYS_FR=["Samedi","Dimanche","Lundi","Mardi","Mercredi","Jeudi"];
  const localRead=k=>{try{return JSON.parse(localStorage.getItem("campusdz_"+k)||"[]")}catch{return []}};
  const localWrite=(k,v)=>localStorage.setItem("campusdz_"+k,JSON.stringify(v));
  function timetable(){
    const day=S.day||DAYS_AR[(new Date().getDay()+1)%7],items=localRead("timetable").filter(x=>x.day===day),days=S.lang==="ar"?DAYS_AR:DAYS_FR;
    $("cdzMain").innerHTML=head("جدول التوقيت الأسبوعي","Emploi du temps hebdomadaire",t("سجّل حصصك حسب اليوم والوقت. يُحفظ الجدول على هذا الجهاز.","Organisez vos cours par jour et horaire. Le planning est enregistré sur cet appareil."))+
      '<div class="cdz-box"><div class="cdz-actions">'+days.map((d,i)=>'<button class="cdz-btn '+(DAYS_AR[i]===day?'':'alt')+'" data-day="'+DAYS_AR[i]+'">'+d+'</button>').join("")+'</div></div>'+
      '<div class="cdz-box"><h3>'+t("إضافة حصة جديدة","Ajouter un cours")+'</h3><form id="classForm"><div class="cdz-field"><label>'+t("المقياس","Matière")+'</label><input name="subject" maxlength="90" required></div><div class="cdz-grid"><div class="cdz-field"><label>'+t("اليوم","Jour")+'</label><select name="day">'+DAYS_AR.map((d,i)=>'<option value="'+d+'" '+(d===day?'selected':'')+'>'+days[i]+'</option>').join("")+'</select></div><div class="cdz-field"><label>'+t("التوقيت","Horaire")+'</label><input name="time" placeholder="08:30 - 10:00" required></div><div class="cdz-field"><label>'+t("القاعة","Salle")+'</label><input name="room" maxlength="60"></div><div class="cdz-field"><label>'+t("الفوج","Groupe")+'</label><input name="group" maxlength="40"></div></div><button class="cdz-btn" type="submit">'+t("حفظ الحصة","Enregistrer")+'</button></form></div>'+
      '<div class="cdz-box"><h3>'+t("حصص يوم ","Cours du ")+(S.lang==="ar"?day:days[DAYS_AR.indexOf(day)])+'</h3><div id="classRows">'+(items.length?items.sort((a,b)=>a.time.localeCompare(b.time)).map(x=>'<div class="cdz-item"><h4>'+esc(x.subject)+'</h4><div class="cdz-sub">🕒 '+esc(x.time)+' · '+t("القاعة","Salle")+': '+esc(x.room||"—")+' · '+t("الفوج","Groupe")+': '+esc(x.group||"—")+'</div><button class="cdz-btn red" data-remove-class="'+x.id+'">'+t("حذف","Supprimer")+'</button></div>').join(""):'<div class="cdz-empty">'+t("لا توجد حصص مسجلة لهذا اليوم.","Aucun cours enregistré pour ce jour.")+'</div>')+'</div></div>'+
      '<p class="cdz-sub">'+t("ملاحظة: هذا جدول شخصي محفوظ محلياً، وليس جدولاً رسمياً صادراً عن الجامعة.","Note : planning personnel stocké localement, non officiel.")+'</p>';
    $("cdzMain").querySelectorAll("[data-day]").forEach(b=>b.onclick=()=>{S.day=b.dataset.day;render("timetable")});
    $("classForm").onsubmit=e=>{e.preventDefault();const d=new FormData(e.currentTarget),arr=localRead("timetable");arr.push({id:String(Date.now()),subject:String(d.get("subject")).trim(),day:String(d.get("day")),time:String(d.get("time")).trim(),room:String(d.get("room")).trim(),group:String(d.get("group")).trim()});localWrite("timetable",arr);S.day=String(d.get("day"));render("timetable");msg("تم حفظ الحصة.","Cours enregistré.")};
    $("cdzMain").querySelectorAll("[data-remove-class]").forEach(b=>b.onclick=()=>{localWrite("timetable",localRead("timetable").filter(x=>x.id!==b.dataset.removeClass));render("timetable")});
  }
  function exams(){
    const items=localRead("exams").sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
    $("cdzMain").innerHTML=head("رزنامة الامتحانات","Calendrier des examens",t("نظّم مواعيد امتحاناتك واحتفظ بها على هذا الجهاز.","Organisez vos examens et conservez-les sur cet appareil."))+
      '<div class="cdz-box"><h3>'+t("إضافة امتحان","Ajouter un examen")+'</h3><form id="examForm"><div class="cdz-field"><label>'+t("المقياس","Matière")+'</label><input name="subject" maxlength="90" required></div><div class="cdz-grid"><div class="cdz-field"><label>'+t("التاريخ","Date")+'</label><input name="date" type="date" required></div><div class="cdz-field"><label>'+t("التوقيت","Horaire")+'</label><input name="time" type="time"></div><div class="cdz-field"><label>'+t("القاعة","Salle")+'</label><input name="room" maxlength="60"></div></div><button class="cdz-btn" type="submit">'+t("إضافة إلى الرزنامة","Ajouter")+'</button></form></div>'+
      '<div class="cdz-box"><h3>'+t("الامتحانات القادمة","Examens à venir")+'</h3><div id="examRows">'+(items.length?items.map(x=>'<div class="cdz-item"><h4>'+esc(x.subject)+'</h4><div class="cdz-sub">📅 '+esc(x.date)+' · '+esc(x.time||"—")+' · '+t("القاعة","Salle")+': '+esc(x.room||"—")+'</div><button class="cdz-btn red" data-remove-exam="'+x.id+'">'+t("حذف","Supprimer")+'</button></div>').join(""):'<div class="cdz-empty">'+t("لم تضف أي امتحان بعد.","Aucun examen enregistré.")+'</div>')+'</div></div>';
    $("examForm").onsubmit=e=>{e.preventDefault();const d=new FormData(e.currentTarget),arr=localRead("exams");arr.push({id:String(Date.now()),subject:String(d.get("subject")).trim(),date:String(d.get("date")),time:String(d.get("time")||""),room:String(d.get("room")||"").trim()});localWrite("exams",arr);render("exams");msg("تمت إضافة الامتحان.","Examen ajouté.")};
    $("cdzMain").querySelectorAll("[data-remove-exam]").forEach(b=>b.onclick=()=>{localWrite("exams",localRead("exams").filter(x=>x.id!==b.dataset.removeExam));render("exams")});
  }


  function services(){
    const a=S.app||{},s=S.student||{};
    const cards=[
      ["card","🪪","البطاقة الجامعية الرقمية","Carte universitaire numérique","عرض بياناتك الجامعية الأساسية."],
      ["market","🛍️","السوق الجامعي","Marché universitaire","بيع وشراء وتبادل المستلزمات بين الطلبة."],
      ["lost","🔎","المفقودات والموجودات","Objets perdus et trouvés","انشر بلاغاً أو ابحث عن غرض مفقود."],
      ["library","📚","المكتبة الجامعية","Bibliothèque universitaire","الوصول إلى الملفات والمراجع التعليمية."],
      ["news","📢","أخبار الجامعة","Actualités universitaires","تابع الإعلانات والمستجدات عند توفر المصدر."],
      ["timetable","🗓️","جدول التوقيت","Emploi du temps","نظّم حصصك الأسبوعية."],
      ["exams","📝","رزنامة الامتحانات","Calendrier des examens","احتفظ بمواعيد امتحاناتك."],
      ["messages","💬","المحادثات","Messages","تابع محادثاتك مع الطلبة."],
      ["notifications","🔔","الإشعارات","Notifications","راجع التنبيهات المرتبطة بحسابك."]
    ];
    $("cdzMain").innerHTML=head("الخدمات الجامعية","Services universitaires",t("كل خدمات Campus DZ في مكان واحد.","Tous les services Campus DZ au même endroit."))+
      '<div class="cdz-box"><h3>'+t("بياناتك الجامعية","Vos informations universitaires")+'</h3><div class="cdz-grid"><div><div class="cdz-sub">'+t("الاسم واللقب","Nom complet")+'</div><b>'+esc([s.firstName,s.lastName].filter(Boolean).join(" ")||"—")+'</b></div><div><div class="cdz-sub">'+t("الرقم الجامعي","Matricule")+'</div><b>'+esc(a.studentNumber||S.user.email.split("@")[0])+'</b></div><div><div class="cdz-sub">'+t("الجامعة","Université")+'</div><b>'+esc(a.universityName||"—")+'</b></div><div><div class="cdz-sub">'+t("التخصص","Spécialité")+'</div><b>'+esc(s.major||"—")+'</b></div></div></div>'+
      '<div class="cdz-grid">'+cards.map(x=>'<button class="cdz-item cdz-service" data-service="'+x[0]+'" style="text-align:start;cursor:pointer;color:inherit"><div style="font-size:25px;margin-bottom:8px">'+x[1]+'</div><h4>'+t(x[2],x[3])+'</h4><div class="cdz-sub">'+t(x[4],x[3]==="Messages"?"Consultez vos conversations avec les étudiants.":x[3]==="Emploi du temps"?"Organisez vos cours chaque semaine.":x[3]==="Calendrier des examens"?"Gardez vos dates d’examen.":x[3]==="Notifications"?"Consultez les alertes de votre compte.":x[3]==="Carte universitaire numérique"?"Consultez vos informations universitaires.":x[3]==="Marché universitaire"?"Vente et échange entre étudiants.":x[3]==="Objets perdus et trouvés"?"Signalez ou recherchez un objet.":x[3]==="Bibliothèque universitaire"?"Accédez aux ressources pédagogiques.":"Consultez les actualités lorsqu’une source est disponible.")+'</div><div class="cdz-actions"><span class="cdz-pill">'+t("فتح الخدمة","Ouvrir le service")+'</span></div></button>').join("")+'</div>';
    $("cdzMain").querySelectorAll("[data-service]").forEach(b=>b.onclick=()=>render(b.dataset.service));
  }

  function news(){$("cdzMain").innerHTML=head("أخبار الجامعة","Actualités universitaires",esc(S.app&&S.app.universityName||""))+'<div class="cdz-box"><h3>'+t("مصادر أخبار الجامعة","Sources d’actualités")+'</h3><div class="cdz-sub">'+t("تطبيق Android يجلب الأخبار عبر دليل مصادر الجامعات وWordPress/RSS. نسخة الويب تحتاج إلى موصل خادمي لتجاوز قيود CORS؛ لم أضع أخبارًا وهمية.","L’application Android utilise un répertoire de sources et WordPress/RSS. La version web nécessite un connecteur serveur pour éviter CORS. Aucun faux article n’est affiché.")+'</div></div>';}
  async function loadUser(u){S.user=u;const a=await db.collection("studentApplications").doc(u.uid).get();S.app=a.data()||{};const sid=S.app.studentNumber||u.email.split("@")[0];let st=await db.collection("students").doc(sid).get();if(!st.exists){const q=await db.collection("students").where("uid","==",u.uid).limit(1).get();if(!q.empty)st=q.docs[0];}S.student=st.exists?st.data():{};}

  function adminTools(){
    const v=$("adminView");if(!v||$("cdzAdmin"))return;
    const box=document.createElement("div");box.id="cdzAdmin";box.className="panel";box.style.marginTop="16px";
    box.innerHTML='<h2>'+t("إدارة Campus DZ","Administration Campus DZ")+'</h2><p class="cdz-sub">'+t("مراجعة طلبات الطلبة وإعلانات السوق وبلاغات المفقودات.","Modération des demandes, annonces et signalements.")+'</p><div class="cdz-actions"><button class="cdz-btn" id="adStudents">'+t("طلبات الطلبة","Étudiants")+'</button><button class="cdz-btn alt" id="adMarket">'+t("إعلانات السوق","Marché")+'</button><button class="cdz-btn alt" id="adLost">'+t("بلاغات المفقودات","Objets perdus")+'</button></div><div id="adRows" style="margin-top:14px"></div>';
    v.appendChild(box);$("adStudents").onclick=adminStudents;$("adMarket").onclick=()=>adminItems("marketListings");$("adLost").onclick=()=>adminItems("lostFoundReports");adminStudents();
  }
  async function adminStudents(){
    const el=$("adRows");if(!el)return;el.innerHTML='<div class="cdz-empty">'+t("جارٍ التحميل…","Chargement…")+'</div>';
    try{const snap=await db.collection("studentApplications").where("status","==","pending").get();el.innerHTML=snap.empty?'<div class="cdz-empty">'+t("لا توجد طلبات معلّقة.","Aucune demande en attente.")+'</div>':snap.docs.map(d=>'<article class="cdz-item"><h4>'+esc(d.data().studentNumber||d.id)+'</h4><div class="cdz-sub">'+esc(d.data().universityName||"")+'</div><div class="cdz-actions"><button class="cdz-btn" data-yes="'+d.id+'">'+t("قبول","Approuver")+'</button><button class="cdz-btn red" data-no="'+d.id+'">'+t("رفض","Refuser")+'</button></div></article>').join("");
      el.querySelectorAll("[data-yes]").forEach(b=>b.onclick=()=>adminStudentStatus(b.dataset.yes,"approved"));el.querySelectorAll("[data-no]").forEach(b=>b.onclick=()=>adminStudentStatus(b.dataset.no,"rejected"));
    }catch(e){el.innerHTML='<div class="cdz-empty">'+t("تعذر تحميل الطلبات؛ تحقق من صلاحيات المدير.","Impossible de charger les demandes.")+'</div>';}
  }
  async function adminStudentStatus(uid,status){
    if(!confirm(t(status==="approved"?"تأكيد قبول الطالب؟":"تأكيد رفض الطلب؟",status==="approved"?"Confirmer l’approbation ?":"Confirmer le refus ?")))return;
    try{const q=await db.collection("students").where("uid","==",uid).get(),batch=db.batch(),up={status,reviewedAt:firebase.firestore.FieldValue.serverTimestamp(),reviewedBy:S.user.uid};batch.update(db.collection("studentApplications").doc(uid),up);q.docs.forEach(d=>batch.update(d.ref,up));await batch.commit();msg("تم تحديث حالة الطالب.","Statut étudiant mis à jour.");adminStudents();}
    catch(e){msg("تعذر تحديث الطلب. راجع قواعد Firestore.","Modification impossible. Vérifiez Firestore.");}
  }
  async function adminItems(collection){
    const el=$("adRows");el.innerHTML='<div class="cdz-empty">'+t("جارٍ التحميل…","Chargement…")+'</div>';
    try{const snap=await db.collection(collection).where("status","==","pending").get();el.innerHTML=snap.empty?'<div class="cdz-empty">'+t("لا توجد عناصر معلّقة.","Aucun élément en attente.")+'</div>':snap.docs.map(d=>{const x=d.data();return '<article class="cdz-item"><h4>'+esc(x.title||x.itemName||"—")+'</h4><div class="cdz-sub">'+esc(x.description||"")+'</div><div class="cdz-actions"><button class="cdz-btn" data-ok="'+d.id+'">'+t("قبول","Approuver")+'</button><button class="cdz-btn red" data-rej="'+d.id+'">'+t("رفض","Refuser")+'</button></div></article>';}).join("");
      el.querySelectorAll("[data-ok]").forEach(b=>b.onclick=()=>adminReview(collection,b.dataset.ok,"approved"));el.querySelectorAll("[data-rej]").forEach(b=>b.onclick=()=>adminReview(collection,b.dataset.rej,"rejected"));
    }catch(e){el.innerHTML='<div class="cdz-empty">'+t("تعذر تحميل العناصر؛ تحقق من صلاحيات المدير.","Impossible de charger les éléments.")+'</div>';}
  }
  async function adminReview(collection,id,status){
    try{await db.collection(collection).doc(id).update({status,reviewedBy:S.user.uid,reviewedAt:firebase.firestore.FieldValue.serverTimestamp()});msg("تم تحديث الحالة.","Statut mis à jour.");adminItems(collection);}
    catch(e){msg("تعذر تحديث العنصر. تحقق من صلاحيات المدير.","Modification impossible. Vérifiez les droits admin.");}
  }
  $("langBtn")?.addEventListener("click",()=>{S.lang=document.documentElement.lang==="fr"?"ar":"fr";if($("cdzApp"))render(S.page);});

  auth.onAuthStateChanged(async u=>{if(!u)return;try{S.user=u;const token=await u.getIdTokenResult(true);S.admin=token.claims.admin===true;if(S.admin){adminTools();return;}await loadUser(u);if(S.app.status==="approved")mount();}catch(e){console.warn("Campus DZ web modules",e);}});
  window.CampusDZWeb={render,refresh:()=>render(S.page)};
})();