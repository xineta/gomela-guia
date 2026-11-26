{
 const b=document.body,es=document.getElementById('b-es'),en=document.getElementById('b-en');
 function set(l){b.classList.toggle('en',l==='en');document.documentElement.lang=l;if(es){es.setAttribute('aria-pressed',l==='es');en.setAttribute('aria-pressed',l==='en')}try{localStorage.setItem('gomela-lang',l)}catch(e){}}
 let l=null;try{l=localStorage.getItem('gomela-lang')}catch(e){}
 if(l!=='es'&&l!=='en'){l=(navigator.language||'es').toLowerCase().startsWith('es')?'es':'en'}
 set(l);
 if(es){es.addEventListener('click',()=>set('es'));en.addEventListener('click',()=>set('en'))}

 // Install as an app (Android/Chrome offers a prompt; iPhone uses Share > Add to Home Screen)
 const ib=document.getElementById('install-btn');let deferred=null;
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;if(ib)ib.hidden=false});
 if(ib)ib.addEventListener('click',async()=>{if(!deferred)return;deferred.prompt();try{await deferred.userChoice}catch(e){}deferred=null;ib.hidden=true});

 // Offline support (only works on the real site, not in previews)
 if('serviceWorker' in navigator&&location.protocol==='https:'&&!location.hostname.endsWith('claude.ai')&&!location.hostname.endsWith('claudeusercontent.com')){
  navigator.serviceWorker.register('sw.js').catch(()=>{});
 }
}
