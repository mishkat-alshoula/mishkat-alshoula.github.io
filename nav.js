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
