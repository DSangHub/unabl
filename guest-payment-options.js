import {payForService} from './service-payments.js';
// Service checkout never includes or transfers the host's cash gift.
export function mountGuestServiceCheckout(codeLabel,{getEvent,getSender}){
 const section=document.createElement('section');section.id='guest-service-checkout';section.setAttribute('data-service-panel','');section.style.cssText='margin:16px 0;padding:16px;border:1px solid #d7c6e6;border-radius:12px;background:#faf5ff';
 const heading=document.createElement('h3'),help=document.createElement('p'),button=document.createElement('button'),status=document.createElement('p');
 heading.textContent='Pay for your e-card';heading.className='font-bold';
 help.textContent='Stripe charges $2.99 for the standard e-card only. Your cash gift is sent separately through the host’s Venmo or Cash App. A gift access code is needed for host wallet access, not the card fee.';
 button.type='button';button.className='host-save-button';button.textContent='Checkout with Stripe · e-card $2.99';
 status.setAttribute('data-service-status','');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 button.onclick=async()=>{
  const message=document.getElementById('guestMessage').value.trim(),event=getEvent();
  if(!event){status.textContent='Find your host’s published event first.';return;}
  if(!message||message.length>1200){status.textContent='Write a card message of 1–1,200 characters above before checkout.';document.getElementById('guestMessage').focus();return;}
  const card={v:1,language:'en',upgrade:false,occasion:'congrats',to:event.title.slice(0,60),from:getSender().slice(0,60),message};
  try{sessionStorage.setItem('unabl-card-cart',JSON.stringify({card,gift:0}));}
  catch{status.textContent='Browser storage is unavailable. Create and save your card using the card editor before paying.';return;}
  await payForService('blue_card',button,status);
 };
 section.append(heading,help,button,status);codeLabel.after(section);
}
