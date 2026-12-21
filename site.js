'use strict';
const form=document.getElementById('quote-form'),svc=document.getElementById('service'),area=document.getElementById('suburb'),job=document.getElementById('job'),msg=document.getElementById('message'),status=document.getElementById('status');
function update(){msg.value='Hi Louis, could I get a quote for the following job?\n\nService: '+svc.value+'\nSuburb: '+area.value.trim()+'\nDetails: '+job.value.trim()+'\n\nThank you!';document.getElementById('count').textContent=job.value.length+'/600';status.textContent='';for(const field of [area,job])field.setCustomValidity('')}
[svc,area,job].forEach(el=>el.addEventListener('input',update));update();
form.addEventListener('submit',event=>{event.preventDefault();for(const field of [area,job])field.setCustomValidity(field.value.trim()?'':'Please complete this field.');if(!form.reportValidity())return;location.assign('https://wa.me/27792998977?text='+encodeURIComponent(msg.value.trim()))});
function expand(){if(/^#service-[0-4]$/.test(location.hash)){const el=document.querySelector(location.hash);el.open=true;el.scrollIntoView()}}
window.addEventListener('hashchange',expand);expand();
document.querySelectorAll('.ribbon a').forEach(a=>a.addEventListener('click',()=>document.querySelector(a.hash).open=true));
document.querySelectorAll('[data-job]').forEach(a=>a.addEventListener('click',()=>{svc.selectedIndex=Number(a.dataset.job);update()}));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target)}}),{threshold:.06});document.querySelectorAll('section').forEach(el=>{el.classList.add('reveal');observer.observe(el)})}

