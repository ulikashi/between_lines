const protagonistDefaults=['Элис','Лючия','Лера'];
const protagonistIds=['city-lera','summer-heroine','moon-lera'];
state.names=state.names&&typeof state.names==='object'&&!Array.isArray(state.names)?state.names:{};
function protagonistName(id=active){return state.names[id]||protagonistDefaults[id]}
function characterName(character){return character.id===protagonistIds[active]?protagonistName():character.id==='city-father'?'Отец':character.name}
function personalizedText(text){
 const name=protagonistName();
 if(name===protagonistDefaults[active])return text;
 const aliases=[/Элис/gu,/Лючия/gu,/(?:Лера|Лерка|Леру)/gu];
 return text.replace(aliases[active],(word,index)=>{if(/[\p{L}]/u.test(text[index-1]||'')||/[\p{L}]/u.test(text[index+word.length]||''))return word;if(word==='Леру'||(active===0&&text.slice(0,index).endsWith('Встреть ')))return name.replace(/а$/u,'у').replace(/я$/u,'ю');return name});
}
const naming=document.createElement('dialog');naming.id='name-dialog';naming.setAttribute('aria-labelledby','name-title');
ReaderViews.nameForm(naming);
document.body.append(naming);let pendingStory=null;
const startReading=play;
function originalPlay(id){
 const run=state.runs[id];
 if(run){
  const next=nextUnreadEpisode(id);
  if(next!==null){
   payForReading(id,next,()=>{
    beginNextEpisode(id,next);
    startReading(id);
   });
  }else{
   startReading(id);
   if(run.step>=readingEnd())showSummerFinale();
  }
 }
 else payForReading(id,0,sequence=>startReading(id,sequence));
}
play=function(id){
 document.body.classList.toggle('moon-story', id === 2);
 if(!state.names[id]){if(state.runs[id]?.step>0||state.runs[id]?.beat>0){state.names[id]=protagonistDefaults[id];save();originalPlay(id);return}pendingStory=id;$('#hero-name').value='';$('#hero-name').setCustomValidity('');$('#name-context').textContent=['Уиткомб, Англия. Осень 1958 года. Последний поезд к морю.','Лигурийское побережье, лето 1937 года. Ты работаешь в туринском издательстве и впервые взяла месяц у моря.','Будущее. Героиня — специалист орбитальной станции «Луна-9».'][id];$('#name-hint').textContent=`Если оставить поле пустым, героиню будут звать ${protagonistDefaults[id]}.`;naming.showModal();return}originalPlay(id)};
function beginNamedStory(){if(pendingStory===null)return;const input=$('#hero-name');const value=input.value.normalize('NFC').trim().replace(/\s+/g,' ');if(value&&!/^[\p{L}\p{M}]+(?:[ '\u2019-][\p{L}\p{M}]+)*$/u.test(value)){input.setCustomValidity('Используйте буквы, пробел, дефис или апостроф.');input.reportValidity();return}const id=pendingStory;state.names[id]=value||protagonistDefaults[id];save();naming.close();originalPlay(id)}
$('#name-form').onsubmit=e=>{e.preventDefault();beginNamedStory()};$('.name-close').onclick=()=>naming.close();$('#hero-name').oninput=e=>e.target.setCustomValidity('');naming.addEventListener('close',()=>{pendingStory=null});
