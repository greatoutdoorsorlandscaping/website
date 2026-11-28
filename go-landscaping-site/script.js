var t=document.getElementById('toggle'),m=document.getElementById('menu');
if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o)})}
document.querySelectorAll('.chips button').forEach(function(b){b.addEventListener('click',function(){
document.querySelectorAll('.chips button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
var c=b.getAttribute('data-f');document.querySelectorAll('[data-cat]').forEach(function(p){p.hidden=!(c==='all'||p.getAttribute('data-cat')===c)})})});
