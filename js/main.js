(function(){
var mb=document.getElementById('abrarMenuBtn'),nl=document.getElementById('abrarNavLinks');
if(mb&&nl){mb.addEventListener('click',function(){var o=nl.classList.toggle('is-open');mb.setAttribute('aria-expanded',o?'true':'false')})}
var q=new URLSearchParams(location.search);
// two-level product filter: service tabs + sub-service pills
var tabs=document.querySelectorAll('[data-product-filter]'),pills=document.querySelectorAll('[data-sub-filter]'),wrap=document.querySelector('.abrar-subtabs'),cnt=document.querySelector('.abrar-count');
if(tabs.length){var st={svc:q.get('cat')||'all',sub:q.get('sub')||'all'};
function apply(){tabs.forEach(function(t){var on=t.getAttribute('data-product-filter')===st.svc;t.classList.toggle('active',on);t.setAttribute('aria-pressed',on)});
 var any=false;pills.forEach(function(p){var show=p.getAttribute('data-svc')===st.svc;p.hidden=!show;if(show)any=true;var on=p.getAttribute('data-sub-filter')===st.sub;p.classList.toggle('active',on&&show)});
 wrap.hidden=!any;var n=0;
 document.querySelectorAll('.abrar-product-card[data-svc]').forEach(function(c){var ok=(st.svc==='all'||c.dataset.svc===st.svc)&&(st.sub==='all'||c.dataset.sub===st.sub);c.classList.toggle('is-hidden',!ok);if(ok)n++});
 if(cnt)cnt.textContent='Showing '+n+' products'}
tabs.forEach(function(t){t.addEventListener('click',function(){st.svc=t.getAttribute('data-product-filter');st.sub='all';apply()})});
pills.forEach(function(p){p.addEventListener('click',function(){st.sub=p.getAttribute('data-sub-filter');apply()})});
apply()}
var rb=document.querySelectorAll('[data-rev-filter]');rb.forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-rev-filter');rb.forEach(function(x){var on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',on)});document.querySelectorAll('.abrar-review').forEach(function(r){r.classList.toggle('is-hidden',f!=='all'&&r.dataset.platform!==f)})})});
document.addEventListener('click',function(ev){var z=ev.target.closest('.abrar-zoom');if(!z)return;var o=document.createElement('div');o.className='abrar-lightbox';o.innerHTML='<div class="abrar-lb-box"><button type="button" class="abrar-lb-x" aria-label="Close">×</button><img src="" alt=""><div class="abrar-lb-bar"><strong></strong><a class="abrar-btn abrar-btn-primary">Request a Quote</a></div></div>';o.querySelector('img').src=z.dataset.full;o.querySelector('img').alt=z.dataset.name;o.querySelector('strong').textContent=z.dataset.name;o.querySelector('a').href=z.dataset.quote;o.addEventListener('click',function(e2){if(e2.target===o||e2.target.classList.contains('abrar-lb-x'))o.remove()});document.body.appendChild(o)});
document.addEventListener('keydown',function(ev){if(ev.key==='Escape'){var o=document.querySelector('.abrar-lightbox');if(o)o.remove()}});
var gm=document.getElementById('abrarGalleryMain');
document.querySelectorAll('.abrar-thumbs button').forEach(function(b){b.addEventListener('click',function(){var t=b.querySelector('img');gm.src=t.src;gm.alt=t.alt;document.querySelectorAll('.abrar-thumbs button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true')})});
document.querySelectorAll('.abrar-quote-form').forEach(function(f){
var sel=f.querySelector('select[name=service]'),det=f.querySelector('textarea'),prod=f.querySelector('input[name=product]'),bn=f.parentNode.querySelector('.abrar-quote-for');
var sv=f.getAttribute('data-service')||q.get('service')||'',pd=f.getAttribute('data-product')||q.get('product')||'';
if(sv&&sel)sel.value=sv;if(pd&&prod)prod.value=pd;
if(pd&&det&&!det.value)det.value='Product: '+pd+'\nQuantity: \nSize: \nRequired date: ';
if(bn&&(pd||sv)){bn.textContent='Quote request for: '+(pd||sv);bn.classList.add('on')}
f.addEventListener('submit',function(ev){ev.preventDefault();f.style.display='none';var ok=f.parentNode.querySelector('.abrar-form-ok');if(ok)ok.classList.add('on')})});
if(location.hash==='#quote'){var t=document.getElementById('quote');if(t)t.scrollIntoView()}
})();