import {getText} from './utils.js';

function getDefaultWorkLine(item){
  if(item.category==='government') return 'Government portal and public service platform development';
  if(item.category==='seo') return 'SEO optimisation and search visibility improvements';
  if(item.category==='marketing') return 'Digital marketing strategy and campaign execution';
  if(item.category==='innovations') return 'Innovation-focused product and automation delivery';
  return 'Website and application design and development';
}

export async function initCards(){
  for(const box of document.querySelectorAll('[data-cards]')){
    try{
      const items=JSON.parse(await getText(`/data/${box.dataset.cards}.json`));
      const doc=new DOMParser().parseFromString(await getText(`/components/${box.dataset.template}.html`),'text/html');
      const tpl=doc.querySelector('template');
      const placeholders=[...box.querySelectorAll('[data-category]')];
      const [scopeType,scopeValue]=(box.dataset.scope||'').split(':');
      const isScoped=Boolean(scopeType && scopeValue);
      const context=box.closest('.work-proof, .portfolio-showcase, section, .container') || document;
      const categorySelect=context.querySelector('[data-filter-category]');
      const audienceSelect=context.querySelector('[data-filter-audience]');

      const approvalSignals=items.filter(i=>Object.prototype.hasOwnProperty.call(i,'approved')).map(i=>!!i.approved);
      const hasApprovalSignals=approvalSignals.length>0;
      const sourceItems=hasApprovalSignals ? items.filter(i=>i.approved) : items;
      const render=(categoryFilter='all',audienceFilter='all')=>{
        if(!sourceItems.length){placeholders.forEach(c=>c.hidden=categoryFilter!=='all'&&c.dataset.category!==categoryFilter);return;}
        const list=sourceItems.filter(i=>{
          const inScope=!scopeType || Array.isArray(i[scopeType]) && i[scopeType].includes(scopeValue);
          const matchesCategory=categoryFilter==='all'
            || (i.category ? i.category===categoryFilter : i.categories?.includes(categoryFilter));
          const audiences=Array.isArray(i.audiences) ? i.audiences : [];
          const matchesAudience=audienceFilter==='all' || audiences.includes(audienceFilter);
          return inScope && matchesCategory && matchesAudience;
        });
        const prepared=list.map(item=>({...item,work:item.work||getDefaultWorkLine(item)}));
        box.replaceChildren(...prepared.map(item=>{
          const node=document.importNode(tpl.content,true);
          node.querySelectorAll('[data-field]').forEach(el=>el.textContent=item[el.dataset.field]||'');
          node.querySelectorAll('[data-field]').forEach(el=>{ if(!el.textContent.trim() && el.tagName==='P') el.remove(); });
          const link=item.links?.[scopeValue]||item.url||item.case;
          const a=node.querySelector('[data-link]');
          if(a && link){
            a.setAttribute('href',link);
            if(!item.url && item.case){ a.removeAttribute('target'); a.removeAttribute('rel'); a.querySelector('[data-visit]').innerHTML='Case study <b aria-hidden="true">&rarr;</b>'; }
          } else if(a){ a.removeAttribute('target'); a.removeAttribute('rel'); a.querySelector('[data-visit]')?.remove(); a.classList.add('is-static'); }
          const more=node.querySelector('[data-more]'); if(more && !item.brief && !item.impact) more.remove();
          const cs=node.querySelector('[data-case]'); if(cs){ if(item.case && item.url) cs.setAttribute('href',item.case); else cs.remove(); }
          const img=node.querySelector('[data-image]'); if(img){if(item.image)img.src=item.image;else img.remove();}
          const ss=node.querySelector('[data-screenshot]');
          if(ss && item.url){
            ss.src=`https://s0.wordpress.com/mshots/v1/${encodeURIComponent(item.url)}?w=900`;
            ss.alt=`Screenshot of ${item.title}`;
          } else if(ss){ ss.parentElement.classList.add('no-shot'); ss.remove(); }
          return node;
        }));
        if(!list.length){
          const section=box.closest('.portfolio-showcase, .work-proof, section');
          if(isScoped && section?.querySelector('[data-cards="projects"]')) {
            section.hidden=true;
            return;
          }
          box.textContent='No projects found for selected filters.';
        } else {
          box.closest('.portfolio-showcase, .work-proof, section')?.removeAttribute('hidden');
        }
      };


      const buttons=[...context.querySelectorAll('[data-filter]')];
      if(buttons.length){
        buttons.forEach(b=>b.addEventListener('click',()=>{
          buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));
          render(b.dataset.filter || 'all','all');
        }));
      }

      if(categorySelect || audienceSelect){
        const onChange=()=>render(categorySelect?.value || 'all',audienceSelect?.value || 'all');
        categorySelect?.addEventListener('change',onChange);
        audienceSelect?.addEventListener('change',onChange);
        onChange();
      } else {
        render('all','all');
      }
    }catch(err){console.error(err);box.textContent='Projects did not load. Refresh to try again.';}
  }
}
