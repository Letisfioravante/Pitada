import { recipes, categories } from './data.js';

const drawings = {
  pot:'<path d="M3 11h18M5 11v6a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-6M6 8h12M10 8V6a2 2 0 0 1 4 0v2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  spark:'<path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>',
  book:'<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>',
  search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
  grid:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  cup:'<path d="M4 8h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zm13 1h2a2 2 0 0 1 0 4h-2M8 3v2m5-2v2"/>',
  leaf:'<path d="M20 4c-9 0-15 3-15 10a5 5 0 0 0 5 5c7 0 10-6 10-15ZM4 20l9-9"/>',
  save:'<path d="M6 5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v15l-6-4-6 4z"/>',
  share:'<path d="M12 16V3m-4 4 4-4 4 4M6 11H4v9h16v-9h-2"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-14a3 3 0 0 1 0 6m2 2a4 4 0 0 1 2 4v2"/>'
};
const icon = name => '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+drawings[name]+'</svg>';
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const $ = selector => document.querySelector(selector);
const get = (key, fallback) => { try { return JSON.parse(localStorage.getItem('pitada:'+key)) ?? fallback; } catch { return fallback; } };
const put = (key, value) => { try { localStorage.setItem('pitada:'+key,JSON.stringify(value)); return true; } catch { return false; } };
const numbers = new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2});
const money = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const dialog = $('#dialog');
const body = $('#dialog-body');
const pageSize = 24;
let visibleCount = pageSize;
let view = 'explore', category = 'Todas', selected, portions, toastTimer, modalTrigger;
const legacyRecipes = get('mine',[]);
let saved = get('saved',[]), imported = get('imported',[]);
const all = () => [...recipes,...legacyRecipes,...imported.filter(r=>!legacyRecipes.some(o=>o.id===r.id))];
const lookup = id => all().find(r=>r.id===id);
const normalize = s => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
const https = value => { try { const u=new URL(value); return u.protocol==='https:'?u.href:''; } catch { return ''; } };
const cover = (r,extra='') => {
  const path = r.photo && (/^[a-z0-9-]+\.jpg$/.test(r.photo) ? 'assets/'+r.photo : https(r.photo));
  return path ? '<img class="cover '+extra+'" src="'+esc(path)+'" alt="'+esc(r.title)+'" '+(extra?'':'loading="lazy"')+'>' : '<span class="cover placeholder '+extra+'" aria-hidden="true">'+icon('pot')+'</span>';
};
const meta = (r,count=r.servings) => '<span class="meta"><span>'+icon('clock')+r.time+' min</span><span>'+icon('people')+count+(count===1?' porção':' porções')+'</span>'+(r.cost===null?'':'<span class="price">'+money.format(r.cost)+' / porção</span>')+'</span>';
const bookmark = r => '<button class="bookmark" type="button" data-save="'+esc(r.id)+'" aria-label="Salvar '+esc(r.title)+'" aria-pressed="'+saved.includes(r.id)+'">'+icon('save')+'</button>';
const card = r => '<article class="card"><button class="card-open" type="button" data-recipe="'+esc(r.id)+'">'+cover(r)+'<span class="card-copy"><span class="eyebrow">'+esc(r.category)+'</span><span class="card-title">'+esc(r.title)+'</span>'+meta(r)+'</span></button>'+bookmark(r)+'</article>';

function render() {
  const titles = {explore:['O que vamos cozinhar?','Encontre receitas que cabem no bolso e na rotina.'],saved:['Receitas salvas','Encontre os pratos que você quer fazer de novo.']};
  $('#hero').hidden = view!=='explore';
  $('#section-title').textContent=titles[view][0];
  $('#subtitle').textContent=titles[view][1];
  document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view); if(b.dataset.view===view) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');});
  $('#filters').hidden=view!=='explore';
  $('#filters').innerHTML=categories.map(([label,shape])=>'<button type="button" class="chip '+(label===category?'active':'')+'" data-filter="'+label+'" aria-pressed="'+(label===category)+'">'+icon(shape)+label+'</button>').join('');
  const query=normalize($('#search').value.trim());
  const available=view==='saved'?all().filter(r=>saved.includes(r.id)):recipes;
  const matches=available.filter(r=>{
    const byCategory=view!=='explore'||category==='Todas'||(category==='Até 30 min'&&r.time<=30)||(category==='Vegetarianas'&&r.vegetarian)||r.category===category;
    return byCategory&&normalize([r.title,r.description,...r.ingredients.map(i=>i[1])].join(' ')).includes(query);
  });
  const message=query||available.length?'Nenhuma receita encontrada.':'Toque no marcador de uma receita para salvá-la aqui.';
  $('#result-count').textContent=matches.length===1?'1 receita':matches.length+' receitas';
  $('#load-more').hidden=matches.length<=visibleCount;
  $('#cards').innerHTML=matches.length?matches.slice(0,visibleCount).map(card).join(''):'<div class="empty"><p>'+message+'</p></div>';
}
function setView(next){
  view=next;
  visibleCount=pageSize;
  category='Todas';
  $('#search').value='';
  render();
  window.scrollTo(0,0);
}
function toast(message) {
  const item=$('#toast');
  item.textContent=message;
  item.hidden=false;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{item.hidden=true;},2600);
}
function toggleSave(id) {
  const next=saved.includes(id)?saved.filter(value=>value!==id):[...saved,id];
  if(!put('saved',next)){toast('Não foi possível salvar neste navegador.');return;}
  saved=next;
  render();
  if(dialog.open&&selected?.id===id){
    const button=body.querySelector('[data-save]');
    if(button){button.setAttribute('aria-pressed',String(saved.includes(id))); button.innerHTML=icon('save')+(saved.includes(id)?'Salva':'Salvar');}
  }
  toast(saved.includes(id)?'Receita salva.':'Receita removida das salvas.');
}
const closeButton=()=>'<button class="close" type="button" data-close aria-label="Fechar">'+icon('close')+'</button>';
function show() {
  if(!dialog.open){modalTrigger=document.activeElement;dialog.showModal();}
  dialog.scrollTop=0;
  body.querySelector('[data-close]')?.focus();
}
function showRecipe(r) {
  selected=r;
  portions=r.servings;
  const photoCredit=r.credit?' <a class="photo-source" href="'+esc(r.credit)+'" target="_blank" rel="noopener noreferrer">'+esc(r.creditName||'Crédito da foto')+'</a>':'';
  const description=r.description?' <span>'+esc(r.description)+'</span>':'';
  body.innerHTML=cover(r,'modal-cover')+'<div class="modal-pad"><div class="modal-head"><div><span class="eyebrow">'+esc(r.category)+'</span><h2 id="dialog-title">'+esc(r.title)+'</h2></div>'+closeButton()+'</div><div id="recipe-meta">'+meta(r)+'</div><p class="modal-copy">'+description+photoCredit+'</p><div class="actions"><button class="button secondary" type="button" data-save="'+esc(r.id)+'" aria-pressed="'+saved.includes(r.id)+'">'+icon('save')+(saved.includes(r.id)?'Salva':'Salvar')+'</button><button class="button primary" type="button" data-share>'+icon('share')+' Compartilhar</button></div><div class="ingredient-head"><h3 class="subhead">Ingredientes</h3><div class="servings"><button type="button" data-portion="-1" aria-label="Diminuir porções">−</button><span id="portion-count"></span><button type="button" data-portion="1" aria-label="Aumentar porções">+</button></div></div><ul id="ingredients" class="ingredient-list"></ul><h3 class="subhead">Modo de preparo</h3><ol class="steps">'+r.steps.map(step=>'<li><label><input type="checkbox"><span>'+esc(step)+'</span></label></li>').join('')+'</ol><div id="share-box"></div></div>';
  updatePortions();
  show();
}
function updatePortions() {
  const checks=[...body.querySelectorAll('#ingredients input')].map(i=>i.checked);
  $('#recipe-meta').innerHTML=meta(selected,portions);
  $('#portion-count').textContent=portions+(portions===1?' porção':' porções');
  body.querySelector('[data-portion="-1"]').disabled=portions<=1;
  body.querySelector('[data-portion="1"]').disabled=portions>=99;
  $('#ingredients').innerHTML=selected.ingredients.map(([qty,item],index)=>'<li><label><input type="checkbox" '+(checks[index]?'checked':'')+'><span>'+(qty===null?'':numbers.format(qty*portions/selected.servings)+' ')+esc(item)+'</span></label></li>').join('');
}
function recipeLink(r) {
  const url=new URL(location.href);
  url.hash=recipes.some(item=>item.id===r.id)?'receita='+r.id:'compartilhada='+encodeURIComponent(JSON.stringify(r));
  return url.href;
}
function showShare() {
  const r=selected;
  const url=recipeLink(r);
  const recipeText=[r.title,r.time+' min · '+r.servings+' porções','', 'Ingredientes',...r.ingredients.map(([qty,name])=>(qty===null?'':numbers.format(qty)+' ')+name),'','Preparo',...r.steps.map((step,i)=>(i+1)+'. '+step)].join('\n');
  const box=$('#share-box');
  if(location.protocol==='file:'){
    box.innerHTML='<div class="share-box"><button class="button secondary" type="button" data-copy-text>Copiar receita em texto</button></div>';
    const copyButton=box.querySelector('[data-copy-text]');
    copyButton.onclick=()=>copy(recipeText,null);
    copyButton.focus();
    return;
  }
  box.innerHTML='<div class="share-box"><label for="share-link">Link da receita</label><input id="share-link" readonly value="'+esc(url)+'"><div class="actions"><button class="button secondary" type="button" data-copy-link>Copiar link</button><button class="button secondary" type="button" data-copy-text>Copiar receita em texto</button></div></div>';
  box.querySelector('#share-link').select();
  box.querySelector('#share-link').focus();
  box.querySelector('[data-copy-link]').onclick=()=>copy(url,box.querySelector('#share-link'));
  box.querySelector('[data-copy-text]').onclick=()=>copy(recipeText,null);
}
async function copy(value,field) {
  try { await navigator.clipboard.writeText(value); toast('Copiado.'); }
  catch {
    const fallback=field||document.createElement('textarea');
    if(!field){fallback.value=value;fallback.setAttribute('aria-label','Receita em texto');$('#share-box').append(fallback);}
    fallback.focus();
    fallback.select();
    if(document.execCommand('copy')){if(!field)fallback.remove();toast('Copiado.');}
    else toast('Selecione e copie o conteúdo.');
  }
}
function readLink() {
  const hash=location.hash.slice(1);
  if(hash.startsWith('receita=')){
    const found=lookup(hash.slice(8));
    if(found)showRecipe(found);
  }
  if(hash.startsWith('compartilhada=')&&hash.length<50000){
    try {
      const input=JSON.parse(decodeURIComponent(hash.slice(14)));
      if(!input||typeof input.title!=='string'||!input.title.trim()||!Array.isArray(input.ingredients)||!Array.isArray(input.steps)||!input.ingredients.length||!input.steps.length) throw Error();
      const r={
        id:'shared-'+(typeof input.id==='string'?input.id.replace(/^shared-/,'').replace(/[^\w-]/g,'').slice(0,80):'receita'),
        title:input.title.slice(0,80), category:input.category==='Café e lanche'?'Café e lanche':'Almoço e jantar',
        time:Math.max(1,Math.min(600,Math.round(Number(input.time)||1))), servings:Math.max(1,Math.min(99,Math.round(Number(input.servings)||1))),
        cost:typeof input.cost==='number'&&input.cost>=0&&input.cost<=9999?input.cost:null, vegetarian:false, photo:https(input.photo),
        ingredients:input.ingredients.slice(0,100).map(([qty,label])=>[typeof qty==='number'&&Number.isFinite(qty)&&qty>=0?qty:null,String(label??'').slice(0,180)]),
        steps:input.steps.slice(0,100).map(step=>String(step).slice(0,500)), description:'Receita compartilhada com você.'
      };
      imported=[...imported.filter(item=>item.id!==r.id),r];
      put('imported',imported);
      showRecipe(r);
    } catch { toast('Esse link de receita está inválido.'); }
  }
}
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);});
document.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',()=>setView(el.dataset.view)));
$('.top .brand').addEventListener('click',event=>{event.preventDefault();setView('explore');});
$('#search').addEventListener('input',()=>{visibleCount=pageSize;render();});
$('#load-more').addEventListener('click',()=>{
  const firstNew=visibleCount;
  visibleCount+=pageSize;
  render();
  $('#cards').querySelectorAll('[data-recipe]')[firstNew]?.focus();
});
$('#featured').addEventListener('click',()=>showRecipe(recipes[0]));
$('#filters').addEventListener('click',event=>{const chip=event.target.closest('[data-filter]');if(chip){category=chip.dataset.filter;visibleCount=pageSize;render();$('#filters .active').focus();}});
$('#cards').addEventListener('click',event=>{
  const save=event.target.closest('[data-save]');
  const open=event.target.closest('[data-recipe]');
  if(save){toggleSave(save.dataset.save);[...$('#cards').querySelectorAll('[data-save]')].find(b=>b.dataset.save===save.dataset.save)?.focus();}
  if(open)showRecipe(lookup(open.dataset.recipe));
});
document.addEventListener('error',event=>{
  const img=event.target;
  if(img instanceof HTMLImageElement&&img.classList.contains('cover')){
    const replacement=document.createElement('span');
    replacement.className=img.className+' placeholder';
    replacement.innerHTML=icon('pot');
    img.replaceWith(replacement);
  }
},true);
dialog.addEventListener('click',event=>{
  if(event.target===dialog||event.target.closest('[data-close]'))dialog.close();
  const save=event.target.closest('[data-save]');
  if(save)toggleSave(save.dataset.save);
  const portion=event.target.closest('[data-portion]');
  if(portion){portions+=Number(portion.dataset.portion);updatePortions();}
  if(event.target.closest('[data-share]'))showShare();
});
dialog.addEventListener('close',()=>{const id=selected?.id;selected=null;if(modalTrigger?.isConnected)modalTrigger.focus();else if(id)[...$('#cards').querySelectorAll('[data-recipe]')].find(b=>b.dataset.recipe===id)?.focus();});
window.addEventListener('hashchange',readLink);
render();
readLink();

