// A public event hashtag is separate from the private gift access code.
export function mountHostHashtag(container,event,save){
 const section=document.createElement('section'),heading=document.createElement('h4'),help=document.createElement('p');
 section.className='host-event-box';heading.textContent='Generate #Hashtag';heading.className='font-bold';
 help.textContent='Share this public hashtag so guests can find your event. This is different from your private gift access code. Changing a saved hashtag stops old invitation links from finding this event.';
 const form=document.createElement('form'),label=document.createElement('label'),input=document.createElement('input'),actions=document.createElement('div'),status=document.createElement('p');
 label.textContent='Event #Hashtag';input.value=event.hashtag;input.required=true;input.minLength=3;input.maxLength=61;input.autocomplete='off';input.spellcheck=false;input.style.cssText='display:block;width:100%;min-width:0;padding:10px;border:1px solid #94a3b8;border-radius:6px';label.append(input);
 actions.className='host-event-actions';status.setAttribute('role','status');status.className='host-save-status';
 const generate=document.createElement('button'),saveButton=document.createElement('button'),copy=document.createElement('button');
 generate.type=copy.type='button';saveButton.type='submit';generate.textContent='Generate hashtag';saveButton.textContent='Save hashtag';copy.textContent='Copy hashtag';
 for(const button of [generate,saveButton,copy])button.className='host-save-button';
 const normalized=()=>input.value.trim().replace(/^#/,'').toLowerCase();
 generate.onclick=()=>{
  const base=event.title.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,40)||'event';
  input.value=base+'_'+crypto.randomUUID().replace(/-/g,'').slice(0,8);
  status.textContent='Hashtag generated. Select Save hashtag before sharing.';input.focus();
 };
 copy.onclick=async()=>{
  if(normalized()!==event.hashtag){status.textContent='Save your hashtag before copying it.';return;}
  try{await navigator.clipboard.writeText('#'+event.hashtag);status.textContent='Hashtag copied. Paste it into your invitation.';}
  catch{input.focus();input.select();status.textContent='Copy the selected hashtag using your browser or keyboard.';}
 };
 form.onsubmit=async e=>{
  e.preventDefault();const tag=normalized();
  if(!/^[a-z0-9_]{3,60}$/.test(tag)){status.textContent='Use 3–60 letters, numbers, or underscores.';return;}
  if(tag===event.hashtag){status.textContent='This hashtag is already saved. You can copy and share it.';return;}
  saveButton.disabled=generate.disabled=copy.disabled=true;status.textContent='Saving hashtag…';
  try{await save(tag);input.value=tag;status.textContent='Hashtag saved. Copy and share it with your guests.';}
  catch(error){status.textContent=error.code==='23505'?'That hashtag is already in use. Generate another or enter your own.':error.message;}
  finally{saveButton.disabled=generate.disabled=copy.disabled=false;}
 };
 actions.append(generate,saveButton,copy);form.append(label,actions,status);section.append(heading,help,form);container.append(section);
}
