export function initForms(){
  document.querySelectorAll('[data-form]').forEach(form=>{
    const status=form.querySelector('.form__status');
    form.addEventListener('input',e=>e.target.removeAttribute('aria-invalid'));
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const bad=[...form.elements].filter(f=>f.willValidate&&!f.checkValidity());
      bad.forEach(f=>f.setAttribute('aria-invalid','true'));
      if(bad.length){bad[0].focus();status.textContent=`Please check: ${bad.map(f=>f.name==='tel'?'phone':f.name).join(', ')}.`;return;}
      status.textContent='Online enquiries are not connected yet. Your message has not been sent.';
    });
  });
}
