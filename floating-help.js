const form=document.getElementById('faq-form'),answer=document.getElementById('faq-answer');
if(form&&answer){
 const style=document.createElement('style');style.textContent=`
 .unabl-help-launcher{position:fixed;right:16px;bottom:max(16px,env(safe-area-inset-bottom));z-index:12000;max-width:min(280px,calc(100vw - 32px));padding:12px 16px;border:2px solid #fff;border-radius:16px;background:#6b21a8;color:#fff;box-shadow:0 4px 20px #0003;text-align:left;font:inherit;cursor:pointer;line-height:1.4}
 .unabl-help-launcher small{display:block;font-size:14px}.unabl-help-launcher strong{display:block;font-size:18px}
 .unabl-help-launcher:focus-visible,.unabl-help-panel button:focus-visible{outline:3px solid #eab308;outline-offset:3px}
 .unabl-help-panel{position:fixed;inset:auto 16px max(16px,env(safe-area-inset-bottom)) auto;margin:0;width:min(440px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;padding:20px;border:2px solid #7e22ce;border-radius:18px;background:#fff;color:#1e293b;box-shadow:0 10px 60px #0004;font-size:16px}
 .unabl-help-panel::backdrop{background:#0003}.unabl-help-panel header{display:flex;justify-content:space-between;align-items:center;gap:12px}.unabl-help-panel h2{font-size:20px;font-weight:800}.unabl-help-close{padding:8px 12px;min-height:44px;border:1px solid #94a3b8;border-radius:8px;background:#fff;color:#581c87;font-weight:700}
 .unabl-help-panel #faq-form>div{display:flex;flex-direction:column}.unabl-help-panel #faq-question{font-size:16px}.unabl-help-panel #faq-answer{min-height:24px}.unabl-help-panel a{color:#6b21a8;text-decoration:underline}
 @media(max-width:480px){.unabl-help-launcher{right:10px;bottom:max(10px,env(safe-area-inset-bottom));max-width:230px;padding:10px 14px}.unabl-help-panel{right:10px;bottom:max(10px,env(safe-area-inset-bottom));width:calc(100vw - 20px);max-height:calc(100dvh - 20px)}}`;
 document.head.append(style);
 const launcher=document.createElement('button');launcher.type='button';launcher.className='unabl-help-launcher';launcher.setAttribute('aria-haspopup','dialog');launcher.setAttribute('aria-controls','unabl-help-panel');launcher.setAttribute('aria-expanded','false');launcher.innerHTML='<small>Do you need help navigating the site?</small><strong>I need help!!</strong>';
 const panel=document.createElement('dialog');panel.id='unabl-help-panel';panel.className='unabl-help-panel';panel.setAttribute('aria-labelledby','unabl-help-title');
 panel.innerHTML='<header><h2 id="unabl-help-title">How can we help?</h2><button type="button" class="unabl-help-close">Close</button></header><p>Ask about host setup, finding an event, gift access codes, cards, or payments.</p><div data-help-content></div><p style="font-size:14px;margin-top:16px">AI answers can be mistaken. This assistant cannot access your account or confirm payments.</p><a href="#faq" data-help-faq>Read all FAQs and step-by-step guides</a>';
 const formMarker=document.createComment('FAQ form position'),answerMarker=document.createComment('FAQ answer position');form.before(formMarker);answer.before(answerMarker);
 let opener=launcher;
 function openHelp(event){if(panel.open)return;opener=event?.currentTarget||launcher;panel.querySelector('[data-help-content]').append(form,answer);launcher.setAttribute('aria-expanded','true');panel.showModal();document.getElementById('faq-question').focus();}
 function closeHelp(){panel.close();}
 panel.addEventListener('close',()=>{formMarker.after(form);answerMarker.after(answer);launcher.setAttribute('aria-expanded','false');opener?.focus();});
 launcher.addEventListener('click',openHelp);panel.querySelector('button').onclick=closeHelp;
 panel.querySelector('[data-help-faq]').onclick=()=>{closeHelp();document.getElementById('faq').scrollIntoView({block:'start'});};
 document.body.append(launcher,panel);
 // Keep help accessible while the card editor's modal is open.
 const cardHeader=document.querySelector('.ecard-dialog-head');
 if(cardHeader){const cardHelp=document.createElement('button');cardHelp.type='button';cardHelp.textContent='I need help!!';cardHelp.addEventListener('click',openHelp);cardHeader.append(cardHelp);}
}
