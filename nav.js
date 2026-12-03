(function(){
if(window.__mkNav)return;window.__mkNav=1;
var home=location.pathname.replace(/\/gallery\/.*$/,'/').replace(/\/index\.html$/,'/')||'/';
if(home.charAt(home.length-1)!=='/')home+='/';
var onGallery=/\/gallery\//.test(location.pathname);
var css=document.createElement('style');
css.textContent='#mk-top{direction:rtl;font-family:Tahoma,Arial,sans-serif;position:relative;z-index:50}'+
'#mk-ban{height:120px;background:linear-gradient(90deg,rgba(6,34,26,.92) 0%,rgba(6,34,26,.55) 55%,rgba(6,34,26,.25) 100%),url('+home+'gallery/1-g01.jpg) center 32%/cover;display:flex;align-items:center;gap:16px;padding:0 20px;border-bottom:3px solid #d9b24c}'+
'#mk-ban img{height:84px;background:#fffdf6;border-radius:14px;padding:6px 8px;box-shadow:0 0 0 2px #d9b24c}'+
'#mk-ban b{display:block;color:#f6e7b5;font-size:26px;line-height:1.3}#mk-ban span{color:#fff;font-size:16px}'+
'#mk-nav{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;background:#0f3d2a;padding:8px 10px;border-bottom:2px solid #b88a2a}'+
'#mk-nav a{color:#f6e7b5;text-decoration:none;font-weight:bold;font-size:16px;padding:8px 18px;border-radius:999px;border:1px solid rgba(217,178,76,.6);cursor:pointer}'+
'#mk-nav a:hover{background:#d9b24c;color:#0f3d2a}'+
'@media(max-width:600px){#mk-ban{height:92px}#mk-ban img{height:62px}#mk-ban b{font-size:18px}#mk-ban span{font-size:12px}#mk-nav a{padding:6px 12px;font-size:14px}}';
document.head.appendChild(css);
var d=document.createElement('div');d.id='mk-top';
d.innerHTML='<div id="mk-ban"><img src="'+home+'1-logo0.png" alt="شعار المجمع"><div><b>مجمع مدارس مشكاة الشعلة</b><span>المهارات الرقمية للمرحلة الابتدائية</span></div></div>'+
'<nav id="mk-nav"><a data-k="home" href="'+home+'">الرئيسية</a>'+(onGallery?'':'<a data-k="games">الألعاب</a><a data-k="units">الوحدات</a>')+'<a href="'+home+'gallery/">معرض الصور</a></nav>';
document.body.insertBefore(d,document.body.firstChild);
function goto(t){var h=[].slice.call(document.querySelectorAll('h1,h2,h3')).filter(function(x){return x.textContent.trim()===t})[0];
if(h)h.scrollIntoView({behavior:'smooth',block:'start'});}
d.addEventListener('click',function(e){var a=e.target.closest('a[data-k]');if(!a)return;var k=a.getAttribute('data-k');
if(k==='home'&&!onGallery){e.preventDefault();var b=document.querySelector('header button,[role=banner] button');if(b&&document.querySelector('main')&&!/ابدأ المغامرة/.test(document.body.innerText)){b.click();}window.scrollTo({top:0,behavior:'smooth'});}
if(k==='games'){e.preventDefault();goto('الألعاب');}
if(k==='units'){e.preventDefault();goto('الوحدات');}});
})();
(function(){
var M={'تعلّم الأساسيات':5,'العمل على النص':6,'عالمي المتصل':7,'البرمجة بسكراتش':8,'عرضي التقديمي':9,'العمل على الأرقام':10,'الوسائط المتعددة':11,'مقدمة في علم الروبوت':12,'الذكاء الاصطناعي':13,'التعامل مع المستندات':6,'البرمجة والتفاعل في سكراتش':8,'التصميم ثلاثي الأبعاد':2,'جداول البيانات':10,'قواعد البيانات':3,'البرمجة باستخدام سكراتش':8};
var s=document.createElement('style');
s.textContent='.mk-hero{direction:rtl;margin:16px auto 6px;max-width:920px;padding:0 12px}.mk-hero div{position:relative;border-radius:20px;overflow:hidden;border:3px solid #d9b24c;box-shadow:0 14px 40px rgba(20,10,60,.35),0 0 0 6px rgba(255,255,255,.55)}.mk-hero img{display:block;width:100%;height:auto;animation:mkz 14s ease-in-out infinite alternate}@keyframes mkz{from{transform:scale(1)}to{transform:scale(1.04)}}.mk-hero div:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,rgba(255,240,190,.28) 50%,transparent 60%);background-size:250% 100%;animation:mks 6s linear infinite}@keyframes mks{from{background-position:150% 0}to{background-position:-100% 0}}';
document.head.appendChild(s);
function run(){
 var m=document.querySelector('main.unitpage');var ex=document.querySelector('.mk-hero');
 if(!m){if(ex)ex.remove();return;}
 var h=m.querySelector('header.l-hero h1');if(!h)return;
 var t=h.textContent.trim();
 if(ex&&ex.getAttribute('data-t')===t&&ex.parentNode===m)return;
 if(ex)ex.remove();
 var n=M[t]||1;var nn=('0'+n).slice(-2);
 var f=document.createElement('figure');f.className='mk-hero';f.setAttribute('data-t',t);f.style.margin='16px auto 6px';
 f.innerHTML='<div><img alt="'+t+'" src="/gallery/'+n+'-g'+nn+'.jpg"></div>';
 m.insertBefore(f,m.firstChild);
}
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run();
})();
