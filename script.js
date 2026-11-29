var t=document.getElementById('toggle'),m=document.getElementById('menu');
if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o)})}
document.querySelectorAll('.chips button').forEach(function(b){b.addEventListener('click',function(){
document.querySelectorAll('.chips button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
var c=b.getAttribute('data-f');document.querySelectorAll('[data-cat]').forEach(function(p){p.hidden=!(c==='all'||p.getAttribute('data-cat')===c)})})});
(function(){var d=document.getElementById('s2');if(!d)return;
function iso(x){return x.toISOString().slice(0,10)}
var n=new Date(),m=new Date(n.getTime()+21*864e5);d.min=iso(n);d.max=iso(m);
d.addEventListener('change',function(){var w=new Date(d.value+'T12:00:00').getDay();
d.setCustomValidity(w===0||w===6?'':'Please choose a Saturday or Sunday (winter hours).');d.reportValidity()})})();
