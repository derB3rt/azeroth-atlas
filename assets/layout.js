'use strict';
/* Azeroth Atlas UI refresh — grouped navigation without changing localStorage. */
(() => {
  const groups=[
    {id:'start',label:'Start',icon:'⌂',tabs:[['overview','Übersicht']]},
    {id:'build',label:'Builds & Talente',icon:'✦',tabs:[['builds','Builds'],['talents','Talente'],['compare','Build-Vergleich']]},
    {id:'loot',label:'Dungeons & Loot',icon:'◈',tabs:[['loot','Loot Advisor'],['guide','Dungeon-Guide'],['dungeons','Alle Dungeons']]},
    {id:'world',label:'Farmen & Planen',icon:'⌖',tabs:[['map','Farmkarte'],['farming','Farmspots'],['session','Session-Planer']]},
    {id:'personal',label:'Mein Charakter',icon:'♙',tabs:[['characters','Charaktere'],['notes','Notizen & Backup']]}
  ];
  const findGroup = tab => groups.find(g=>g.tabs.some(x=>x[0]===tab))||groups[0];
  const chromeOriginal=renderChrome;
  renderChrome=function(){
    chromeOriginal();
    const group=findGroup(state.tab);
    const nav=document.querySelector('#tabs');
    const subnav=document.querySelector('#subtabs');
    if(!nav||!subnav)return;
    nav.innerHTML=groups.map(g=>{
      const active=g.id===group.id;
      return `<button type="button" class="atlas-main-tab ${active?'active':''}" data-tab="${g.tabs[0][0]}" ${active?'aria-current="page"':''} aria-label="${g.label}"><span aria-hidden="true" class="atlas-tab-icon">${g.icon}</span><span>${g.label}</span></button>`;
    }).join('');
    subnav.innerHTML=group.tabs.length>1
      ? `<span class="atlas-subnav-label">${group.label}</span>`+group.tabs.map(([id,label])=>`<button type="button" data-tab="${id}" class="atlas-subnav-tab ${state.tab===id?'active':''}" ${state.tab===id?'aria-current="page"':''}>${label}</button>`).join('')
      : '';
    subnav.hidden=group.tabs.length<2;
  };
  const renderOriginal=render;
  render=function(){
    if(state.tab==='professions')state.tab='overview';
    renderOriginal();
    if(state.tab==='overview' && state.classId==='hunter' && state.buildId==='my-hunter'){
      const container=document.querySelector('#section-overview');
      if(container){
        const html=`<section class="atlas-recommendation" aria-label="Hunter Level-Guide">
          <div class="atlas-rec-copy">
            <div class="atlas-rec-label">LEVEL-GUIDE · BEAST MASTERY</div>
            <h3>Hunter 1–60 <span>35 / 16 / 0</span></h3>
            <p>Pet bindet Gegner, du hältst Auto Shot aktiv. Cat: guter Einzelschaden. Owl/Bird: hilfreich für mehrere Gegner. Boar: angenehmer Einstieg mit Charge. Ab Level 10 Pet zähmen und trainieren; in Dungeons Growl deaktivieren.</p>
          </div>
          <div class="atlas-rec-actions">
            <button type="button" class="atlas-rec-primary" data-tab="talents">Level-Talentplan öffnen</button>
            <button type="button" class="atlas-rec-secondary" data-tab="builds">Andere Builds</button>
          </div>
        </section>`;
        const strip=container.querySelector('.atlas-character-strip');
        if(strip)strip.insertAdjacentHTML('afterend',html);
        else container.insertAdjacentHTML('afterbegin',html);
      }
      return;
    }
    if(state.tab!=='overview'||state.classId!=='druid')return;
    const container=document.querySelector('#section-overview');
    if(!container)return;
    const active=state.buildId==='my-druid';
    const callout=`<section class="atlas-recommendation" aria-label="Druiden Build Empfehlung">
       <div class="atlas-rec-copy"><div class="atlas-rec-label">DEIN AKTUELLER FAVORIT · SOLO & DUNGEON-HEAL</div>
         <h3>Feral / Restoration · Heal-Katze <span>0 / 32 / 19</span></h3>
         <p>Schnell als Katze questen und mit Heilset Dungeons unterstützen. Natural Instinct verbessert Melee-Krits und die Heilung auf Basis deiner Intelligenz. Später kommen Shifting Power und Swiftmend dazu. Der Balance/Resto-Build bleibt als Alternative erhalten.</p>
       </div>
       <div class="atlas-rec-actions">
         <button type="button" class="atlas-rec-primary" data-choose-build="my-druid">${active?'Heal-Katze aktiv ✓':'Heal-Katze wählen'}</button>
         <button type="button" class="atlas-rec-secondary" data-tab="compare">Mit Balance/Resto vergleichen</button>
       </div>
    </section>`;
    const strip=container.querySelector('.atlas-character-strip');
    if(strip)strip.insertAdjacentHTML('afterend',callout);
    else container.insertAdjacentHTML('afterbegin',callout);
  };
  render();
})();
