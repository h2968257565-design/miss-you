/* Love Letter · 手绘情书网页脚本
 * 说明：index.html 已内嵌本脚本以保证单文件独立运行，
 *       此文件为便于二次开发的拆分源码版本。 */
(function(){
  var svg = document.getElementById('art');
  var inks = svg.querySelectorAll('.ink');

  // 逐笔绘制：统一 keyframes + 分组延迟。默认完整显示，动画仅为增强。
  var sceneBase = {1:0.10, 2:0.90, 3:1.60, 4:2.30, 5:3.20};
  var sceneStep = {1:0.08, 2:0.10, 3:0.10, 4:0.055, 5:0.042};
  var sceneCount = {1:0, 2:0, 3:0, 4:0, 5:0};

  inks.forEach(function(el){
    var g = el.closest('[data-scene]');
    var scene = g ? parseInt(g.getAttribute('data-scene'),10) : 2;
    if(isNaN(scene)) scene = 2;
    var i = sceneCount[scene]++;
    var delay = sceneBase[scene] + i*sceneStep[scene];
    var dur = (scene===2||scene===3) ? 0.85 : (scene===4 ? 0.55 : 0.5);
    el.style.animation = 'drawLine ' + dur + 's cubic-bezier(.35,.05,.2,1) ' + delay + 's both';
  });

  setTimeout(function(){ svg.classList.add('done'); }, 5400);
  // 兜底：动画结束后强制所有笔画完整显示，防止个别浏览器动画状态异常
  setTimeout(function(){
    inks.forEach(function(el){ el.style.animation='none'; el.style.strokeDashoffset='0'; });
  }, 5600);

  // 点击信封：信纸上移 + 温柔文案淡入
  var open = false;
  var msg = document.getElementById('msg');
  var hit = document.getElementById('artRoot');
  function toggle(){
    open = !open;
    svg.classList.toggle('open', open);
    msg.classList.toggle('show', open);
  }
  // Pointer Events 统一处理，避免移动端重复触发
  if(window.PointerEvent){
    hit.addEventListener('pointerup', function(e){ e.preventDefault(); toggle(); });
  }else{
    hit.addEventListener('click', toggle);
  }
})();
