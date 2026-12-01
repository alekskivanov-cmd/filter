(() => {
 const standalone=()=>matchMedia('(display-mode: standalone)').matches || navigator.standalone===true;
 const splash=document.getElementById('splash'), install=document.getElementById('install'), app=document.getElementById('application');
 const show=(el)=>{[splash,install,app].forEach(x=>x.hidden=x!==el);document.body.classList.toggle('launching',el!==app);};
 const open=()=>{show(app);window.scrollTo(0,0);};
 const start=()=>{show(splash);setTimeout(()=>{splash.classList.add('fade');setTimeout(open,220)},matchMedia('(prefers-reduced-motion: reduce)').matches?0:1100);};
 document.getElementById('continue-browser').addEventListener('click',open);
 if(standalone())start();else show(install);
})();
