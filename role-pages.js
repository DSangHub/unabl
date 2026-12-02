(()=>{
 const style=document.createElement('style');style.textContent=`
 body[data-page-role="host"] #content-guest,body[data-page-role="host"] #content-seller,body[data-page-role="host"] #tab-seller,body[data-page-role="host"] .landing-sidebar,body[data-page-role="host"] [data-guest-only]{display:none!important}
 body:not([data-page-role="host"]) [data-host-only]{display:none!important}
 body[data-page-role="host"] .landing-layout{display:block;max-width:1280px;margin:0 auto}
 #host-advertise{position:static;margin-top:0;align-self:start;width:100%}
 body[data-page-role="host"] .unabl-howto,body:not([data-page-role="host"]) .unabl-howto{grid-template-columns:minmax(0,1fr)}
 `;document.head.append(style);
 window.updateUnablRolePage=(tab,navigate=true)=>{
  if(!['host','guest','seller'].includes(tab))return;
  const role=tab==='host'?'host':'guest';document.body.dataset.pageRole=role;window.unablEntryRole=role;
  const current=new URL(location.href),next=new URL(location.href);next.pathname=role==='host'?'/host':'/';
  if(role==='host'){next.searchParams.delete('event');next.hash='';}
  if(navigate&&next.href!==current.href)history.pushState({unablTab:tab},'',next);
  document.title=role==='host'?'Unabl · Host your event':'Unabl.app - Celebrate Together';
  window.dispatchEvent(new CustomEvent('unabl-view-change',{detail:{role,tab}}));
 };
 const initial=location.pathname.replace(/\/$/,'')==='/host'?'host':'guest';
 window.updateUnablRolePage(initial,false);window.switchTab(initial);
 window.addEventListener('popstate',()=>{
  const tab=location.pathname.replace(/\/$/,'')==='/host'?'host':'guest';
  window.switchTab(tab);
 });
})();
