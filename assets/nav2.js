(function(){var n=document.getElementById('nav2');if(!n)return;var g=n.querySelector('.dd-menu a[href="/kolkata-tour-guide/"]');if(g&&!n.querySelector('.dd-menu a[href="/kolkata-airport-pickup/"]')){var f=document.createElement('a');f.href='/kolkata-airport-pickup/';f.setAttribute('data-cta','nav-first-day-friend');f.innerHTML='Hire a Local Friend<small>First Day Friend: airport pickup + 24 h help · from US$35 per group</small>';g.parentNode.insertBefore(f,g.nextSibling);}
var t=n.querySelector('.nav2-toggle'),dds=n.querySelectorAll('.dd');
function closeAll(x){dds.forEach(function(d){if(d!==x){d.classList.remove('open');d.querySelector('.dd-btn').setAttribute('aria-expanded','false')}})}
dds.forEach(function(d){var b=d.querySelector('.dd-btn');b.addEventListener('click',function(e){e.stopPropagation();var o=!d.classList.contains('open');closeAll(d);d.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false')})});
function setMenu(o){n.classList.toggle('menu-open',o);t.setAttribute('aria-expanded',o?'true':'false');t.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.classList.toggle('nav2-lock',o)}
t.addEventListener('click',function(e){e.stopPropagation();setMenu(!n.classList.contains('menu-open'))});
n.querySelectorAll('.nav2-panel a').forEach(function(a){a.addEventListener('click',function(){setMenu(false);closeAll()})});
document.addEventListener('click',function(e){if(!n.contains(e.target)){closeAll();setMenu(false)}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();setMenu(false)}});
})();

/* Meta Pixel (Walking Tours Kolkata website, ID 2049227919087119): page views + WhatsApp and booking clicks */
(function(){if(window.fbq)return;!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','2049227919087119');fbq('track','PageView');
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.href;if(h.indexOf('wa.me')>-1||h.indexOf('whatsapp.com')>-1){fbq('track','Contact',{content_name:'whatsapp'});}else if(h.indexOf('viator.com')>-1||h.indexOf('tripadvisor.')>-1||h.indexOf('getyourguide.')>-1){fbq('track','Lead',{content_name:'booking_click'});}},true);})();

/* Facebook page link in the footer, next to Instagram */
(function(){var FB='https://www.facebook.com/profile.php?id=61579581920606';if(document.querySelector('footer a[href^="'+FB+'"]'))return;var ig=document.querySelector('footer a[href="https://www.instagram.com/walkingtourskolkata/"]');if(!ig)return;var a=document.createElement('a');a.href=FB;a.target='_blank';a.rel='noopener';a.textContent='Walking Tours Kolkata';a.setAttribute('data-cta','footer-facebook');ig.parentNode.insertBefore(document.createTextNode(''),ig.nextSibling);var br=document.createElement('br');ig.after(br,document.createTextNode('Facebook '),a);})();
