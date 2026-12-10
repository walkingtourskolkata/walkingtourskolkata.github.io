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
