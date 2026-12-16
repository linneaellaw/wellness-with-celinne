/* Section preview: page.html?only=<css selector>[,<selector>] shows just those parts (used by /sections/). */
(function(){
  var q=new URLSearchParams(location.search).get('only');
  if(!q)return;
  document.documentElement.classList.add('only-mode');
  var st=document.createElement('style');
  st.textContent='.rv,.sc,.js .rv,.js .sc,.lockup .sig,.lockup .big>span{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important;animation:none!important}'
    +'.hero{min-height:760px!important}.sil .fig img{height:1000px!important}'
    +'html,body{overflow:hidden!important;scroll-behavior:auto!important}'
    +'header.top{position:relative!important}';
  document.head.appendChild(st);
  addEventListener('DOMContentLoaded',function(){
    var keep=[];
    q.split(',').forEach(function(s){try{document.querySelectorAll(s.trim()).forEach(function(e){keep.push(e);});}catch(e){}});
    var path=new Set();
    keep.forEach(function(e){for(var n=e;n&&n!==document.documentElement;n=n.parentElement)path.add(n);});
    keep.forEach(function(e){
      for(var n=e;n&&n!==document.body;n=n.parentElement){
        [].forEach.call(n.parentElement.children,function(c){
          if(!path.has(c)&&c.tagName!=='SCRIPT'&&c.tagName!=='STYLE'&&c.tagName!=='svg'&&c.tagName!=='SVG')c.style.display='none';
        });
      }
    });
    document.querySelectorAll('video').forEach(function(v){v.muted=true;v.play&&v.play().catch(function(){});});
    function send(){try{parent.postMessage({onlyPreview:location.pathname+location.search,h:Math.ceil(document.body.getBoundingClientRect().height)},'*');}catch(e){}}
    send();addEventListener('load',send);setInterval(send,1000);
  });
})();
