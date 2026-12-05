const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ctx={render(){},save(){},showScene(){},active:1,state:{runs:{1:{step:0,beat:0,truth:0,trust:0,boundary:0}}}};vm.createContext(ctx);
for(const file of ['app.js','episodes.js','dialogue-data.js','summer-content.js','visual-assets.js','reader.js','summer-branches.js','summer-sequels.js','story-continuations.js']){let s=fs.readFileSync('dist/'+file,'utf8');if(file==='app.js')s=s.split('\nlet state;')[0];if(file==='reader.js')s=s.split('const reader=document')[0];vm.runInContext(s,ctx);}
vm.runInContext(`
if(stories[1].scenes.length!==74)throw Error('scene count');
for(let ep=0;ep<summerEpisodes.length;ep++){
 const r=state.runs[1],start=currentSummerEpisode().start,end=readingEnd();
 for(let step=start;step<end;step++){
  r.step=step;r.pendingChoice=false;
  const frames=summerSceneFrames(r);if(!frames.length)throw Error('empty scene');
  for(let choice=0;choice<2;choice++)if(!summerConsequences[step][choice].length)throw Error('empty consequence');
  chooseSummer(step%2);const before=r.truth+r.trust+r.boundary;chooseSummer(step%2);if(before!==r.truth+r.trust+r.boundary)throw Error('double award');
  if(!summerBranchFrames(r).length)throw Error('empty response');r.pendingChoice=false;r.step++;
 }
 const total=r.truth+r.trust+r.boundary;if(total!==end)throw Error('cumulative scores');
 if(ep<summerEpisodes.length-1)nextSummerEpisode();
}
const r=state.runs[1];replaySummerEpisode();if(r.step!==71||r.truth+r.trust+r.boundary!==71)throw Error('replay baseline');
if(Object.keys(r.decisions).some(k=>Number(k)>=71))throw Error('replay decisions');
this.counts=summerEpisodes.map(e=>({title:e.title,words:readingFrames[1].slice(e.start,e.end).flat().map(f=>f.text).join(' ').split(/\\s+/).length}));
`,ctx);console.log(ctx.counts);console.log('PASS: 74 scenes, all responses, cumulative stats, duplicate guard, next episode, replay baseline and choices');
vm.runInContext(`
for(const route of [0,1]){
 state.runs[1]={step:13,episode:1,truth:9,trust:3,boundary:1};nextSummerEpisode();
 for(let ep=2;ep<summerEpisodes.length;ep++){
  let r=state.runs[1];const end=readingEnd();
  while(r.step<end){
   const scene=r.step;chooseSummer(route);
   const expected=JSON.stringify(summerBranchFrames(r));
   state.runs[1]=JSON.parse(JSON.stringify(r));r=state.runs[1];
   if(JSON.stringify(summerBranchFrames(r))!==expected)throw Error('reload consequence');
   const direction=visualAssets.scenes.find(s=>s.story===1&&s.scene===scene);
   if(!direction||!visualAssets.backgrounds.some(b=>b.id===direction.background))throw Error('missing scenery');
   for(const f of [...summerSceneFrames(r),...summerBranchFrames(r)])if(f.speaker&&!visualAssets.characters.some(c=>c.id===f.speaker))throw Error('missing portrait');
   r.pendingChoice=false;r.step++;r.beat=0;
  }
  if(r.truth+r.trust+r.boundary!==end)throw Error('legacy total');
  if(ep<summerEpisodes.length-1)nextSummerEpisode();
 }
}
`,ctx);console.log('PASS: both sequel routes, saved response resume, old completed saves, backgrounds and portraits');

vm.runInContext(`
active=0;
for(const choice of [0,1]){
 const run=state.runs[0]={step:13,episode:0,truth:13,trust:0,boundary:0};
 for(let episode=1;episode<cityEpisodes.length;episode++){
  nextSummerEpisode();
  const start=run.step, end=readingEnd();
  if(start!==cityEpisodes[episode].start||end!==cityEpisodes[episode].end)throw Error('city episode boundary');
  while(run.step<end){
   chooseSummer(choice);
   if(!summerBranchFrames(run).length)throw Error('city choice');
   if(!visualAssets.scenes.some(s=>s.story===0&&s.scene===run.step))throw Error('city location');
   run.pendingChoice=false;run.step++;
  }
 }
 replaySummerEpisode();
 if(run.step!==43||run.truth+run.trust+run.boundary!==43)throw Error('city replay');
}
`,ctx);

vm.runInContext(`
active=2;
if(moonEpisodes.length!==4 || stories[2].scenes.length!==22)throw Error('moon episode count');
for(const route of [0,1]){
 const r=state.runs[2]={step:13,episode:0,truth:13,trust:0,boundary:0};
 for(let ep=1;ep<moonEpisodes.length;ep++){
  nextSummerEpisode();
  if(r.step!==moonEpisodes[ep].start)throw Error('moon transition');
  while(r.step<readingEnd()){
   if(!visualAssets.scenes.some(s=>s.story===2&&s.scene===r.step&&s.background))throw Error('moon location');
   chooseSummer(route);
   if(!summerBranchFrames(JSON.parse(JSON.stringify(r))).length)throw Error('moon consequence');
   r.pendingChoice=false;r.step++;
  }
 }
 replaySummerEpisode();
 if(r.step!==19||r.truth+r.trust+r.boundary!==19)throw Error('moon replay');
}
`,ctx);
console.log('PASS: lunar routes, transitions, saved choices and replay');

vm.runInContext(fs.readFileSync('dist/extended-dialogue.js','utf8'),ctx);
vm.runInContext(`
for(let id=0;id<stories.length;id++){
 for(const episode of episodesFor(id)){
  const frames=readingFrames[id].slice(episode.start,episode.end).flat();
  const length=frames.reduce((n,f)=>n+f.text.length,0);
  const dialogue=frames.reduce((n,f)=>n+(f.speaker?f.text.length:0),0);
  if(dialogue*2<=length)throw Error('Dialogue is the minority in '+episode.title);
 }
}
for(const frames of readingFrames[2]){
 if(new Set(frames.filter(f=>f.speaker).map(f=>f.speaker)).size<2)
  throw Error('Orbital scene has no conversation');
}
`,ctx);
console.log('PASS: dialogue across all episodes and named speakers in every orbital scene');
