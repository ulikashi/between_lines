// The wardrobe stores one decision per occasion alongside the episode's other choices.
const fittings = {
 6: {title:'Ужин на балконе', outfits:[
  ['linen','Льняная рубашка'],
  ['rose','Чайная роза'],
  ['coral','Бугенвиллея']
 ]},
 11: {title:'Вечер премьеры', outfits:[
  ['ivory','Белое платье'],
  ['silk','Морское стекло'],
  ['couture','Полночный прибой']
 ]}
};
visualAssets.characters.push({
 id:'summer-marta',name:'Марта',story:1,variants:[{id:'home',file:'assets/full-length/marta.webp',width:640,height:1280}]
});

const figureFile = id => 'assets/full-length/'+id+'.webp';
function selectedLook(run, step) {
 return fittings[step].outfits[run.outfits?.[step] ?? 0];
}
function summerFigure(character,run) {
 if(character !== 'summer-heroine') return character.slice(7);
 if(state.summerOwnedLooks.includes(run.equippedLook))return run.equippedLook;
 if(run.step===6) return selectedLook(run,6)[0];
 if(run.step>=11 && run.step<=19 && run.outfits?.[11]!=null) return selectedLook(run,11)[0];
 return 'linen';
}

const allLooks=Object.values(fittings).flatMap(entry=>entry.outfits);
// Earlier saves record confirmed fittings, but allowed equipping any preview.
const ownedIds=new Set(['linen',...(Array.isArray(state.summerOwnedLooks)?state.summerOwnedLooks:[])]);
for(const [step,index] of Object.entries(state.runs[1]?.outfits||{})){
 const look=fittings[step]?.outfits[index];
 if(look)ownedIds.add(look[0]);
}
state.summerOwnedLooks=allLooks.map(look=>look[0]).filter(id=>ownedIds.has(id));
if(state.runs[1] && !ownedIds.has(state.runs[1].equippedLook))delete state.runs[1].equippedLook;
save();
const wardrobeButton=document.createElement('button');
wardrobeButton.id='vn-wardrobe';
wardrobeButton.type='button';
wardrobeButton.title='Гардероб';
wardrobeButton.setAttribute('aria-label','Гардероб');
wardrobeButton.setAttribute('aria-haspopup','dialog');
wardrobeButton.innerHTML='<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 7a2 2 0 1 1 3 1.7c-.7.4-1 .8-1 1.8v.5l9 6a1 1 0 0 1-.6 1.8H3.6A1 1 0 0 1 3 17l9-6"/></svg>';
$('#vn-menu-toggle').before(wardrobeButton);
const fittingRoom = document.createElement('dialog');
fittingRoom.id='fitting-room';
fittingRoom.setAttribute('aria-labelledby','fitting-title');
document.body.append(fittingRoom);
let fittingIndex = 0;
let browsingWardrobe=false;
const personalWardrobes={
 0:{heroine:'city-lera',title:'Перед выходом',outfits:[['citycoat','Дорожное пальто'],['citytweed','Зелёный твид'],['citywine','Бордовое платье']]},
 2:{heroine:'moon-lera',title:'Перед сменой',outfits:[['moonwork','Рабочий комбинезон'],['moonblue','Синяя форма'],['moonpearl','Жемчужный лётный костюм']]}
};
function readingLook(storyId,character,costume,run){
 if(storyId===1)return summerFigure(character,run);
 if(character==='moon-lera' && costume==='eva')return 'moon-eva';
 const room=personalWardrobes[storyId];
 if(character!==room.heroine)return character;
 const outfit=room.outfits.find(([id])=>id===run.equippedLook);
 return (outfit || room.outfits[0])[0];
}
// Each expression uses the same character, costume and framing as its neutral pose.
function dialogueFigure(storyId, character, costume, run, emotion) {
 const look=readingLook(storyId,character,costume,run);
 if(storyId===1)return figureFile(look);
 const expression={
  smile:'smile',tender:'smile',angry:'tense',afraid:'tense',
  suspicious:'tense',sad:'tense',surprised:'tense'
 }[emotion];
 return figureFile(expression ? look+'-'+expression : look);
}
function ownedLooks(){
 if(active===1)return state.summerOwnedLooks;
 state.storyOwnedLooks??={};
 return state.storyOwnedLooks[active]??=[personalWardrobes[active].outfits[0][0]];
}
function fittingEntry(){
 const room=personalWardrobes[active];
 if(!browsingWardrobe)return room||fittings[state.runs[1].step];
 const looks=room?.outfits||allLooks;
 return {title:'Гардероб',outfits:looks.filter(([id])=>ownedLooks().includes(id)||balance?.owned.includes(id))};

}
wardrobeButton.onclick=()=>{
 browsingWardrobe=true;
 const run=state.runs[active];
 const equipped=active===1?summerFigure('summer-heroine',run):run.equippedLook;
 fittingIndex=Math.max(0,fittingEntry().outfits.findIndex(([id])=>id===equipped));
 displayFitting();
 fittingRoom.showModal();
};
function displayFitting(){
 const entry=fittingEntry();
 const [id,name]=entry.outfits[fittingIndex];
 ReaderViews.fitting(fittingRoom, {
  title:entry.title, name, image:`assets/fitting/${id}.webp`, browsing:browsingWardrobe,
  single:entry.outfits.length===1, price:economyRules.prices[id] || 0,
  owned:Boolean(balance?.owned.includes(id))
 }, turnLook, wearLook);
}
function turnLook(delta){const count=fittingEntry().outfits.length;fittingIndex=(fittingIndex+delta+count)%count;displayFitting()}
fittingRoom.addEventListener('keydown',event=>{
 if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();turnLook(event.key==='ArrowLeft'?-1:1)}
});
let swipeStart;
fittingRoom.addEventListener('pointerdown',event=>{
 if(!event.target.closest('.fitting-mirror') || event.target.closest('button'))return;
 swipeStart=event.clientX;
 fittingRoom.setPointerCapture(event.pointerId);
});
fittingRoom.addEventListener('pointerup',event=>{
 if(swipeStart!=null && Math.abs(event.clientX-swipeStart)>40)
  turnLook(event.clientX<swipeStart?1:-1);
 swipeStart=null;
});
fittingRoom.addEventListener('pointercancel',()=>{swipeStart=null});
function wearLook(){
 const run=state.runs[active];
 if(!fittingRoom.open)return;
 if(browsingWardrobe){
  run.equippedLook=fittingEntry().outfits[fittingIndex][0];
  save();fittingRoom.close();renderReadingScene();return;
 }
 if( run.outfits?.[run.step] != null)return;
 const index=fittingIndex,step=run.step,story=active;
 spend(fittingEntry().outfits[index][0],()=>{
 if(active!==story||state.runs[story]!==run||!fittingRoom.open||run.step!==step||run.outfits?.[step]!=null)return;
 run.outfits??={};
 run.outfits[run.step]=index;
 run.equippedLook=fittingEntry().outfits[index][0];
 if(!ownedLooks().includes(run.equippedLook))ownedLooks().push(run.equippedLook);
 save();fittingRoom.close();showScene();
 });
}
fittingRoom.addEventListener('cancel',event=>{event.preventDefault();fittingRoom.close();if(!browsingWardrobe)closeReader()});
function needsFitting(run,frame){
 if(personalWardrobes[active])return run.outfits?.[run.step]==null && (!run.equippedLook || (run.beat===0 && (run.step===6 || run.step%13===0)));
 return !run.pendingChoice && run.outfits?.[run.step]==null &&
 ((run.step===6 && run.beat===0)||(run.step===11 && frame.text.startsWith('Ты надеваешь простое светлое платье')));
}
function offerFitting(run,frame){
 if(!needsFitting(run,frame))return;
 queueMicrotask(()=>{
  if(!reader.open || state.runs[active]!==run || fittingRoom.open || !needsFitting(run,frame))return;
  browsingWardrobe=false;fittingIndex=0;displayFitting();fittingRoom.showModal();
 });
}

const scenesBeforeWardrobe=summerSceneFrames;
summerSceneFrames=function(run){
 const frames=scenesBeforeWardrobe(run);
 if(run.step===25)return frames.map(f=>f.text.startsWith('Марта отвечает с кухни.')||f.text.startsWith('«Ты тогда уже ушла')?{...f,figure:'summer-marta'}:f);
 if(run.step===11 && run.outfits?.[11]!=null){
  const dressing=['Ты надеваешь простое светлое платье.','Ты надеваешь шёлковое платье.','Ты расправляешь сапфировый подол.'];
  return frames.map(frame=>{
   if(frame.text.startsWith('Ты надеваешь простое светлое платье'))
    return {...frame,figure:'summer-heroine',text:dressing[run.outfits[11]]+frame.text.slice(frame.text.indexOf('.')+1)};
   return frame.text==='Хорошо выглядишь.' ? outfitReaction(run) : frame;
  });
 }
 if(run.step===6 && run.outfits?.[6]!=null){
  return frames.map((frame,index)=>index===0?{...frame,figure:'summer-heroine'}:frame).concat(outfitReaction(run));
 }
 if(run.step===14){
  const knowsTheBusiness=(run[summerTrait.business]||0)>=5;
  return [...frames,...(knowsTheBusiness?[H('Мне нужен прямой номер. Если копия не придёт, кому я смогу позвонить?'),P('Попросите у телефонистки гостиницу «Аврора». Я оставлю у портье своё имя.'),N('Элена ждёт, пока ты запишешь название гостиницы на обороте билета. Теперь следующий разговор можешь начать ты сама.')]:[N('Ты хочешь попросить прямой номер, но Элену уже зовут из зала. На листке остаётся общий адрес фестиваля. Придётся ждать её письма.')])];
 }
 return frames;
};

const outfitCompliments={
 linen:'Тебе идёт эта рубашка. Цвет такой тёплый.',
 ivory:'Тебе очень идёт белое.',
 rose:'Тебе идёт этот розовый. Можно я скажу это просто так, без камеры?',
 silk:'Этот цвет — как вода под нашим балконом. Я её раз десять пытался снять.',
 coral:'Цветы на поясе совсем как те, что у нас под окном. А тебе этот цвет идёт даже больше. Я засмотрелся.',
 couture:'Ты повернулась, и я наконец увидел вышивку. Как пена на волнах. Ты сегодня удивительно красивая.'
};
function outfitReaction(run){
 const look=run.seenLooks?.[run.step] || summerFigure('summer-heroine',run);
 return {...S(outfitCompliments[look]),seenLook:look};
}
