(function(){
  var script=document.currentScript;
  var root=(function(){var path=location.pathname;var m=path.match(/^(.*\/)(tool|blog|category)\/[^\/]+$/);if(m)return new URL(m[1],location.origin);return new URL(path.replace(/[^\/]*$/,''),location.origin);})();
  function routeFile(hash){
    var p=(hash||'').replace(/^#\/?/,'').split('/').filter(Boolean);
    if(p.length===0)return 'index.html';
    if(p[0]==='tool'&&p[1])return 'tool/'+p[1]+'.html';
    if(p[0]==='blog'&&p[1])return 'blog/'+p[1]+'.html';
    if(p[0]==='category'&&p[1])return 'category/'+p[1]+'.html';
    if(['tools','blog','about','contact','faq','privacy','terms','sitemap'].indexOf(p[0])>=0)return p[0]+'.html';
    return null;
  }
  function currentFile(){
    var rel=location.pathname.indexOf(root.pathname)===0?location.pathname.slice(root.pathname.length):location.pathname.split('/').slice(-2).join('/');
    return rel===''?'index.html':rel;
  }
  function go(file){location.href=new URL(file,root).href;}
  if(location.hash.indexOf('#/')===0){
    var f=routeFile(location.hash);
    if(f&&f!==currentFile()){location.replace(new URL(f,root).href);return;}
    if(f)history.replaceState(null,'',location.pathname+location.search);
  }
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('a[href^="#/"]');
    if(a){var f=routeFile(a.getAttribute('href'));if(f){e.preventDefault();go(f);return;}}
    var x=e.target&&e.target.closest&&e.target.closest('a[href]');
    if(x){try{var u=new URL(x.getAttribute('href'),document.baseURI);
      if(((u.protocol==='http:'||u.protocol==='https:')&&u.host!==location.host)||u.protocol==='mailto:'||u.protocol==='tel:'){x.target='_blank';x.rel='noopener noreferrer';}}catch(err){}}
  },true);
  window.addEventListener('hashchange',function(){
    if(location.hash.indexOf('#/')!==0)return;
    var f=routeFile(location.hash);
    if(f&&f!==currentFile())go(f);
  });

  function rewriteLinks(){
    document.querySelectorAll('a[href^="#/"]').forEach(function(a){
      var f=routeFile(a.getAttribute('href'));
      if(f)a.setAttribute('href',new URL(f,root).href);
    });
  }
  rewriteLinks();
  document.addEventListener('DOMContentLoaded',rewriteLinks);
  new MutationObserver(function(mutations){
    mutations.forEach(function(m){
      m.addedNodes.forEach(function(node){
        if(node.nodeType!==1)return;
        var list=[];
        if(node.matches&&node.matches('a[href^="#/"]'))list.push(node);
        if(node.querySelectorAll)node.querySelectorAll('a[href^="#/"]').forEach(function(a){list.push(a);});
        list.forEach(function(a){var f=routeFile(a.getAttribute('href'));if(f)a.setAttribute('href',new URL(f,root).href);});
      });
    });
  }).observe(document.documentElement,{childList:true,subtree:true});
})();

/* falahtool local pictures: one picture file for every tool, no picture links. */
(function(){
  var script=document.currentScript;
  var root=(function(){var path=location.pathname;var m=path.match(/^(.*\/)(tool|blog|category)\/[^\/]+$/);if(m)return new URL(m[1],location.origin);return new URL(path.replace(/[^\/]*$/,''),location.origin);})();
  var tools={"add-days":1,"age":1,"area":1,"attendance":1,"average":1,"base64":1,"bill-split":1,"binary":1,"bmi":1,"bmr":1,"body-fat":1,"break-even":1,"caesar":1,"calorie":1,"case-converter":1,"cgpa":1,"character-counter":1,"circle":1,"coin-dice":1,"color":1,"compound-interest":1,"countdown":1,"currency":1,"data-storage":1,"date-difference":1,"day-of-week":1,"debt-payoff":1,"dedupe-lines":1,"discount":1,"electricity":1,"emi":1,"energy":1,"exponent":1,"factorial":1,"final-grade":1,"find-replace":1,"fraction":1,"freelance":1,"fuel-cost":1,"gcd-lcm":1,"gpa":1,"gradient":1,"gst":1,"hashtag":1,"heart-rate":1,"hex":1,"hourly-wage":1,"html-entity":1,"ideal-weight":1,"inflation":1,"invoice":1,"json":1,"leap-year":1,"length":1,"logarithm":1,"lorem":1,"markdown":1,"marks":1,"markup":1,"morse":1,"mortgage":1,"name-picker":1,"overtime":1,"password":1,"password-strength":1,"percentage":1,"percentage-change":1,"pin":1,"pregnancy":1,"pressure":1,"prime":1,"profit-margin":1,"protein":1,"pythagorean":1,"quadratic":1,"random-number":1,"ratio":1,"reading-time":1,"rectangle":1,"retirement":1,"reverser":1,"roi":1,"simple-interest":1,"sip":1,"sleep":1,"slope":1,"slug":1,"sort-lines":1,"speed":1,"statistics":1,"tax":1,"temperature":1,"text-cleaner":1,"time-duration":1,"time-unit":1,"timezone":1,"tip":1,"triangle":1,"unix":1,"url-encode":1,"username":1,"uuid":1,"volume":1,"volume-conv":1,"water":1,"weight":1,"word-counter":1,"word-frequency":1,"work-hours":1,"zakat":1};
  var pillar={"bmi-chart-what-your-number-means":"bmi","compound-interest-how-money-grows":"compound-interest","emi-calculator-guide-loan-interest-explained":"emi","exact-age-in-years-months-and-days":"age","fiverr-vs-upwork-fee-which-is-cheaper":"freelance","gpa-calculator-guide-for-students":"gpa","gst-and-vat-explained-with-examples":"gst","how-many-words-in-a-5-minute-speech":"reading-time","how-to-calculate-percentage-fast":"percentage","how-to-make-a-strong-password":"password","pakistan-salary-tax-2026-27-guide":"tax","zakat-calculator-guide-nisab-and-2-5-percent":"zakat"};
  window.FalahLocalPictures=tools;
  function pictureUrl(tool){return new URL('images/tools/'+tool+'.webp',root).href;}
  function thumbUrl(tool){return new URL('images/thumbs/'+tool+'.webp',root).href;}
  function toolFromHref(href){
    if(!href)return null;
    var m=String(href).match(/#\/tool\/([a-z0-9-]+)/); if(m&&tools[m[1]])return m[1];
    try{var u=new URL(href,location.href); m=u.pathname.match(/\/tool\/([a-z0-9-]+)\.html$/); if(m&&tools[m[1]])return m[1];}catch(e){}
    return null;
  }
  function blogToolFromHref(href){
    if(!href)return null;
    var slug=null,m=String(href).match(/#\/blog\/([a-z0-9-]+)/);
    if(m)slug=m[1];
    if(!slug){try{var u=new URL(href,location.href); m=u.pathname.match(/\/blog\/([a-z0-9-]+)\.html$/); if(m)slug=m[1];}catch(e){}}
    if(!slug)return null;
    if(pillar[slug])return pillar[slug];
    if(slug.slice(-6)==='-guide'&&tools[slug.slice(0,-6)])return slug.slice(0,-6);
    return null;
  }
  function label(tool){return tool.replace(/-/g,' ');}
  function setImg(img,tool,alt,useThumb){
    var src=useThumb?thumbUrl(tool):pictureUrl(tool);
    if(img.dataset.fallbackTool!==tool&&img.getAttribute('src')!==src)img.setAttribute('src',src);
    var a=alt||(label(tool)+' picture');
    if(img.alt!==a)img.alt=a;
    img.dataset.localPicture=tool;
    img.onerror=function(){
      if(!img.dataset.triedThumb&&img.src.indexOf('/images/tools/')>=0){
        img.dataset.triedThumb='1';img.dataset.fallbackTool=tool;img.src=thumbUrl(tool);
      }else if(!img.dataset.triedHero&&img.src.indexOf('/images/thumbs/')>=0){
        img.dataset.triedHero='1';img.dataset.fallbackTool=tool;img.src=pictureUrl(tool);
      }else{
        var fig=img.closest&&img.closest('figure');
        if(fig)fig.style.display='none';else img.style.display='none';
      }
    };
  }
  function decorateToolCards(){
    document.querySelectorAll('a.glass.group[href]').forEach(function(a){
      var tool=toolFromHref(a.getAttribute('href')); if(!tool)return;
      var img=a.querySelector(':scope > img[data-local-card]');
      if(!img){
        img=document.createElement('img');
        img.dataset.localCard='1'; img.className='local-tool-card-picture';
        img.loading='lazy'; img.decoding='async'; img.setAttribute('fetchpriority','low'); img.width=640; img.height=360;
        a.insertBefore(img,a.firstChild);
      }
      var name=a.querySelector('.font-bold');
      setImg(img,tool,(name?name.textContent.trim():label(tool))+' picture',true);
    });
  }
  function decorateBlogCards(){
    document.querySelectorAll('article.glass').forEach(function(article){
      var link=article.querySelector('h3 a[href]'); if(!link)return;
      var tool=blogToolFromHref(link.getAttribute('href')); if(!tool)return;
      var img=article.querySelector(':scope > img[data-local-blog-card]');
      if(!img){
        img=document.createElement('img');
        img.dataset.localBlogCard='1'; img.className='local-blog-card-picture';
        img.loading='lazy'; img.decoding='async'; img.setAttribute('fetchpriority','low'); img.width=800; img.height=450;
        article.insertBefore(img,article.firstChild);
      }
      setImg(img,tool,link.textContent.trim()+' picture',true);
    });
  }
  function currentTool(){
    var m=location.pathname.match(/\/tool\/([a-z0-9-]+)\.html$/); if(m&&tools[m[1]])return m[1];
    m=location.hash.match(/^#\/tool\/([a-z0-9-]+)/); if(m&&tools[m[1]])return m[1];
    m=location.pathname.match(/\/blog\/([a-z0-9-]+)\.html$/); if(m)return blogToolFromHref(location.href);
    m=location.hash.match(/^#\/blog\/([a-z0-9-]+)/); if(m)return blogToolFromHref(location.href);
    if(/(^|\/)(index\.html)?$/.test(location.pathname))return 'percentage';
    return null;
  }
  function decorateHero(){
    var tool=currentTool(); if(!tool||!tools[tool])return;
    var main=document.querySelector('main[itemtype="https://schema.org/WebApplication"]');
    var article=document.querySelector('article.glass[itemtype="https://schema.org/Article"]');
    var host=main||article; if(!host)return;
    var figure=host.querySelector(':scope > figure[data-local-hero]');
    if(!figure){
      figure=document.createElement('figure');
      figure.dataset.localHero='1'; figure.className='local-hero-figure';
      var img=document.createElement('img');
      img.dataset.localHeroImg='1'; img.className='local-hero-picture';
      img.loading='eager'; img.decoding='async'; img.setAttribute('fetchpriority','high');
      img.width=1280; img.height=720;
      figure.appendChild(img);
      if(main){
        var header=main.querySelector(':scope > div');
        if(header&&header.nextSibling)main.insertBefore(figure,header.nextSibling); else main.appendChild(figure);
      }else{
        var h1=article.querySelector('h1');
        var after=h1&&h1.nextElementSibling?h1.nextElementSibling:h1;
        if(after&&after.nextSibling)article.insertBefore(figure,after.nextSibling); else article.appendChild(figure);
      }
    }
    var heroImg=figure.querySelector('img[data-local-hero-img]');
    var heading=host.querySelector('h1,h2');
    setImg(heroImg,tool,(heading?heading.textContent.trim():label(tool))+' picture');
  }
  var queued=false;
  function decorate(){
    if(queued)return; queued=true;
    requestAnimationFrame(function(){queued=false; decorateToolCards(); decorateBlogCards(); decorateHero();});
  }
  decorate();
  document.addEventListener('DOMContentLoaded',decorate);
  window.addEventListener('hashchange',decorate);
  new MutationObserver(function(mutations){
    for(var i=0;i<mutations.length;i++){
      var m=mutations[i];
      if(m.type==='attributes'){decorate();return;}
      for(var j=0;j<m.addedNodes.length;j++){
        var node=m.addedNodes[j];
        if(node.nodeType!==1)continue;
        if(node.matches&&node.matches('a.glass,article.glass,main,article')){decorate();return;}
        if(node.querySelector&&node.querySelector('a.glass,article.glass,main[itemtype],article[itemtype]')){decorate();return;}
      }
    }
  }).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
})();
