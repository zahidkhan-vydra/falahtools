(function(){
  var script=document.currentScript;
  var root=new URL('../',script.src);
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
  new MutationObserver(rewriteLinks).observe(document.documentElement,{childList:true,subtree:true});
})();

/* FalahTool Unsplash images: one relevant Unsplash photo for every tool. */
(function(){
  var photos = {"add-days": "uML6TfCsWYk", "age": "wUg4u1kKTXw", "area": "fb_mPb5alFI", "attendance": "vyuiyIyboc0", "average": "LNnmSumlwO4", "base64": "FO7kUmBYVi0", "bill-split": "W3SEyZODn8U", "binary": "fsy2bD7Pep8", "bmi": "5jctAMjz21A", "bmr": "SH6vc3VOOwE", "body-fat": "Q1ZSEibNTJs", "break-even": "LgE3whpa5VA", "caesar": "C5SUkYZT7nU", "calorie": "IGfIGP5ONV0", "case-converter": "BVyNlchWqzs", "cgpa": "ztX1huqsUGI", "character-counter": "BTQqjShopxw", "circle": "nN3FgBH4Pi8", "coin-dice": "Ud2YdGYZajk", "color": "T2KOfVwW3g0", "compound-interest": "SoT4-mZhyhE", "countdown": "I84vGUYGUtQ", "currency": "HKMLQe-dW94", "data-storage": "VHmBX7FnXw0", "date-difference": "7ja5zM7PBu8", "day-of-week": "hXyuC9X3JK4", "debt-payoff": "na8l3EPqpvY", "dedupe-lines": "TB7aNN4blTQ", "discount": "GXj28EzNw9I", "electricity": "gxsRL8B_ZqE", "emi": "IhpcZkzOp-E", "energy": "6M9OhcblUHM", "exponent": "gYrYa37fAKI", "factorial": "yD5rv8_WzxA", "final-grade": "oXV3bzR7jxI", "find-replace": "Lk-nu_hX6ms", "fraction": "6WiWCnqk7qY", "freelance": "0yVI5Dd0uMU", "fuel-cost": "nGgBIEB_huw", "gcd-lcm": "kpN36D-X1A0", "gpa": "Kyoshy7BJIQ", "gradient": "Oi_oaJk3qlo", "gst": "ZDClKAAycfU", "hashtag": "c0xrT0QykL8", "heart-rate": "BR8MqYyOPiU", "hex": "iar-afB0QQw", "hourly-wage": "X_fbh4Utwk4", "html-entity": "OqtafYT5kTw", "ideal-weight": "TT042bOytlU", "inflation": "8vgsOVj0OfM", "invoice": "BOPlaf852X0", "json": "Skf7HxARcoc", "leap-year": "fkVdk_BaK3g", "length": "tnbdRX9Yaxk", "logarithm": "Vs6ip7fsld8", "lorem": "JMATuFkXeHU", "markdown": "YZ_V9z8NEqY", "marks": "cbEvoHbJnIE", "markup": "i0Ww6oswlRw", "morse": "k9WWliLDUgc", "mortgage": "t0CRdNl_mTg", "name-picker": "JChRnikx0tM", "overtime": "wSxag1zUalw", "password": "QP7RBa5r8HM", "password-strength": "nYq5qPnyoPE", "percentage": "heiYgqp0Tsk", "percentage-change": "IrRbSND5EUc", "pin": "eNxYF6cexYU", "pregnancy": "NIZeg731LxM", "pressure": "9XsXOdkdxPQ", "prime": "GQ327RPuxhI", "profit-margin": "q3o_8MteFM0", "protein": "wIOBD2k3agQ", "pythagorean": "N5RN0JE5kaY", "quadratic": "jWFXGclQr1M", "random-number": "hFSnuPi0t3Q", "ratio": "j06gLuKK0GM", "reading-time": "v8DSLoY80Xk", "rectangle": "erU2loQxVcE", "retirement": "hnRs_icKhCI", "reverser": "UA8PwPht1Vw", "roi": "ztYmIQecyH4", "simple-interest": "W2L_vvgK4-c", "sip": "mcAUHlGirVs", "sleep": "5NzOfwXoH88", "slope": "w9coDxtsfts", "slug": "fyKpDY7FW_s", "sort-lines": "PrrTltpJdKE", "speed": "AxlHH0jX6Gs", "statistics": "WXQm_NTK0U", "tax": "ffSR5Uyq23k", "temperature": "qs5HR1dG7h4", "text-cleaner": "5bYxXawHOQg", "time-duration": "IZYXvPhx2D4", "time-unit": "dihyYBP9VN8", "timezone": "nXt5HtLmlgE", "tip": "eN_DifpOb4Q", "triangle": "sNYc4cIMNAo", "unix": "f77Bh3inUpE", "url-encode": "O5v8heKY4cI", "username": "UrhMJ6kfKlo", "uuid": "qjnAnF0jIGk", "volume": "vLmo8kAVVt4", "volume-conv": "4bFKX8G419Q", "water": "PCpoG06fcUI", "weight": "CPSjcuuV8E8", "word-counter": "t0xTi6UcaHk", "word-frequency": "DCzpr09cTXY", "work-hours": "vcPtHBqHnKk", "zakat": "TBHOuN6URGU"};
  var pillar = {"bmi-chart-what-your-number-means": "bmi", "compound-interest-how-money-grows": "compound-interest", "emi-calculator-guide-loan-interest-explained": "emi", "exact-age-in-years-months-and-days": "age", "fiverr-vs-upwork-fee-which-is-cheaper": "freelance", "gpa-calculator-guide-for-students": "gpa", "gst-and-vat-explained-with-examples": "gst", "how-many-words-in-a-5-minute-speech": "reading-time", "how-to-calculate-percentage-fast": "percentage", "how-to-make-a-strong-password": "password", "pakistan-salary-tax-2026-27-guide": "tax", "zakat-calculator-guide-nisab-and-2-5-percent": "zakat"};
  window.FalahUnsplashPhotos = photos;
  function url(slug,w,h){return 'https://unsplash.com/photos/'+slug+'/download?w='+w+'&h='+h+'&fit=crop&q=75';}
  function toolFromHref(href){
    if(!href)return null;
    var m=String(href).match(/#\/tool\/([a-z0-9-]+)/); if(m&&photos[m[1]])return m[1];
    try{var u=new URL(href,location.href); m=u.pathname.match(/\/tool\/([a-z0-9-]+)\.html$/); if(m&&photos[m[1]])return m[1];}catch(e){}
    return null;
  }
  function blogToolFromHref(href){
    if(!href)return null;
    var slug=null,m=String(href).match(/#\/blog\/([a-z0-9-]+)/);
    if(m)slug=m[1];
    if(!slug){try{var u=new URL(href,location.href); m=u.pathname.match(/\/blog\/([a-z0-9-]+)\.html$/); if(m)slug=m[1];}catch(e){}}
    if(!slug)return null;
    if(pillar[slug])return pillar[slug];
    if(slug.slice(-6)==='-guide'&&photos[slug.slice(0,-6)])return slug.slice(0,-6);
    return null;
  }
  function label(tool){return tool.replace(/-/g,' ');}
  function setImg(img,tool,w,h,alt){
    var src=url(photos[tool],w,h);
    if(img.getAttribute('src')!==src)img.setAttribute('src',src);
    img.alt=alt||(label(tool)+' photo from Unsplash');
    img.dataset.unsplashTool=tool;
  }
  function decorateToolCards(){
    document.querySelectorAll('a.glass.group[href]').forEach(function(a){
      var tool=toolFromHref(a.getAttribute('href')); if(!tool)return;
      var img=a.querySelector(':scope > img[data-unsplash-card]');
      if(!img){
        img=document.createElement('img');
        img.dataset.unsplashCard='1'; img.loading='lazy'; img.decoding='async';
        img.style.cssText='width:100%;height:112px;object-fit:cover;border-radius:12px;margin-bottom:12px;display:block;background:#111827;';
        a.insertBefore(img,a.firstChild);
      }
      var name=a.querySelector('.font-bold');
      setImg(img,tool,640,360,(name?name.textContent.trim():label(tool))+' photo from Unsplash');
    });
  }
  function decorateBlogCards(){
    document.querySelectorAll('article.glass').forEach(function(article){
      var link=article.querySelector('h3 a[href]'); if(!link)return;
      var tool=blogToolFromHref(link.getAttribute('href')); if(!tool)return;
      var img=article.querySelector(':scope > img[data-unsplash-blog-card]');
      if(!img){
        img=document.createElement('img');
        img.dataset.unsplashBlogCard='1'; img.loading='lazy'; img.decoding='async';
        img.style.cssText='width:100%;height:140px;object-fit:cover;border-radius:14px;margin-bottom:14px;display:block;background:#111827;';
        article.insertBefore(img,article.firstChild);
      }
      setImg(img,tool,800,450,link.textContent.trim()+' photo from Unsplash');
    });
  }
  function currentTool(){
    var m=location.pathname.match(/\/tool\/([a-z0-9-]+)\.html$/); if(m&&photos[m[1]])return m[1];
    m=location.hash.match(/^#\/tool\/([a-z0-9-]+)/); if(m&&photos[m[1]])return m[1];
    m=location.pathname.match(/\/blog\/([a-z0-9-]+)\.html$/); if(m)return blogToolFromHref(location.href);
    m=location.hash.match(/^#\/blog\/([a-z0-9-]+)/); if(m)return blogToolFromHref(location.href);
    if(/(^|\/)(index\.html)?$/.test(location.pathname))return 'percentage';
    return null;
  }
  function decorateHero(){
    var tool=currentTool(); if(!tool||!photos[tool])return;
    var main=document.querySelector('main[itemtype="https://schema.org/WebApplication"]');
    var article=document.querySelector('article.glass[itemtype="https://schema.org/Article"]');
    var host=main||article; if(!host)return;
    var figure=host.querySelector(':scope > figure[data-unsplash-hero]');
    if(!figure){
      figure=document.createElement('figure'); figure.dataset.unsplashHero='1';
      figure.style.cssText='margin:0 0 24px;';
      var img=document.createElement('img'); img.dataset.unsplashHeroImg='1'; img.loading='eager'; img.decoding='async'; img.setAttribute('fetchpriority','high');
      img.style.cssText='width:100%;height:min(320px,42vw);min-height:180px;object-fit:cover;border-radius:18px;display:block;background:#111827;';
      var cap=document.createElement('figcaption');
      cap.style.cssText='margin-top:8px;font-size:12px;color:var(--muted);';
      cap.innerHTML='Photo from <a data-unsplash-credit target="_blank" rel="noopener noreferrer" style="color:#5eead4;text-decoration:underline;text-underline-offset:3px;">Unsplash</a>';
      figure.appendChild(img); figure.appendChild(cap);
      if(main){
        var header=main.querySelector(':scope > div');
        if(header&&header.nextSibling)main.insertBefore(figure,header.nextSibling); else main.appendChild(figure);
      }else{
        var h1=article.querySelector('h1');
        var after=h1&&h1.nextElementSibling?h1.nextElementSibling:h1;
        if(after&&after.nextSibling)article.insertBefore(figure,after.nextSibling); else article.appendChild(figure);
      }
    }
    var heroImg=figure.querySelector('img[data-unsplash-hero-img]');
    var heading=host.querySelector('h1,h2');
    setImg(heroImg,tool,1280,720,(heading?heading.textContent.trim():label(tool))+' photo from Unsplash');
    var credit=figure.querySelector('a[data-unsplash-credit]');
    if(credit)credit.href='https://unsplash.com/photos/'+photos[tool]+'?utm_source=falahtool&utm_medium=referral';
  }
  var queued=false;
  function decorate(){
    if(queued)return; queued=true;
    requestAnimationFrame(function(){queued=false; decorateToolCards(); decorateBlogCards(); decorateHero();});
  }
  decorate();
  document.addEventListener('DOMContentLoaded',decorate);
  window.addEventListener('hashchange',decorate);
  new MutationObserver(decorate).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
})();

