// effect
(function(){
  var words=["Frontend Developer","Web Designer"],i=0,j=0,del=false,el=document.getElementById('typed');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){el.textContent=words[0];return;}
  function tick(){
    var w=words[i];
    el.textContent=w.slice(0,j);
    if(!del&&j<w.length){j++;setTimeout(tick,90);}
    else if(!del){del=true;setTimeout(tick,1600);}
    else if(j>0){j--;setTimeout(tick,45);}
    else{del=false;i=(i+1)%words.length;setTimeout(tick,300);}
  }
  tick();
})();

// 
(function(){
  var links=[].slice.call(document.querySelectorAll('.links a.link'));
  var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
  var obs=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        links.forEach(function(a){a.classList.remove('active');});
        if(map[e.target.id])map[e.target.id].classList.add('active');
      }
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('main section').forEach(function(s){obs.observe(s);});
})();

// foto
(function(){
  var input=document.getElementById('photoInput'),img=document.getElementById('gambar1.jpeg'),box=document.getElementById('photo');
  input.addEventListener('change',function(){
    var f=input.files&&input.files[0];if(!f)return;
    var r=new FileReader();
    r.onload=function(){img.src=r.result;box.classList.add('has-img');};
    r.readAsDataURL(f);
  });
})();
