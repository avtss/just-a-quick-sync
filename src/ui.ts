import {s,advance,checkpoint,alertMsg,times,tasks,boss,pos,focus,interactables} from './story'
import {doors} from './floor'
import {resize,renderer,view} from './render'
import {audio,level,fx} from './audio'
export const settings={sensitivity:1,volume:.42,mute:false,reduced:false,steady:false,quality:1}
const main=document.querySelector('main')!
main.innerHTML='<div id="film"></div><div id="hud"><div id="dot">·</div><div id="time"></div><div id="task"></div><div id="status"></div><div id="prompt"></div><div id="speech"></div><div id="notice"></div><div id="call"></div></div><div id="dark"></div><div id="overlay"></div>'
const el=(id:string)=>document.getElementById(id)!
export const overlay=el('overlay')
const button=(id:string,text:string,primary=false)=>'<button data-id="'+id+'" class="'+(primary?'primary':'')+'">'+text+'</button>'
export const title='<h1>JUST A<br>QUICK SYNC</h1><p>The meeting has no scheduled end time.</p>'
const brand='<small>◢ &nbsp; TASKWELL &nbsp; / &nbsp; PEOPLE OPERATIONS</small>'
let busy=false,tab='Workspace',last=''
export function lock(){renderer.domElement.requestPointerLock()?.catch(()=>{})}
export function leave(){
 if(busy)return
 s.mode='play';s.seat=false;lock()
 if(s.peace>s.time)s.peace=s.time+8
}
export const queue=['Update API requirements document','Make the AI more AI.','Change everything back to the previous version.','Investigate why nobody reads the documentation.']
const schedule=['09:00 Daily standup','09:30 Pre-sync','10:00 Sync','11:00 Post-sync','12:00 Lunch & Learn','13:00 Meeting about reducing meetings']
let issue=0
function computer(){
 const status=s.step===0?'In Progress':s.step===7?'Resolved':'Reopened'
 const selected=issue===0
 const action=!selected?button('issue0','Return to TASK-404'):busy?'<p>Submitting changes …</p>':s.step===0?button('complete','Complete'):s.step===7?button('close','Close final ticket'):'<div class="reopen"><b>Requirements have changed. Ticket reopened.</b><br>Manager · Hey! Got a minute?<br>QUICK SYNC · 17:57 — No end time<br>Attendance: Mandatory</div>'
 const ticket='<small>PROJECTS &nbsp; / &nbsp; PLATFORM &nbsp; / &nbsp; TASK-'+(404+issue)+'</small><h3>'+queue[issue]+'</h3>'+
 '<div class="meta"><span>Assignee<b>'+'You'+'</b></span><span>Priority<b>'+(issue===1?'Critical':'Normal')+'</b></span><span>Due<b>'+(issue===1?'Yesterday':'Fri, 18:00')+'</b></span><span>Status<select aria-label="Status"><option>'+ (selected?status:'Backlog')+'</option><option>Request review</option><option disabled>Blocked · needs approval</option><option disabled>Closed · use workflow</option></select></span></div>'+
 action+(selected&&s.step===1?'<h4>Scope creep · 3 new tickets assigned to you</h4>'+queue.slice(1).map((q,i)=>'<div class="event">TASK-'+(405+i)+' &nbsp; '+q+'</div>').join(''):'')+'<h4>Activity &nbsp; · &nbsp; History</h4><div class="event"><b>AL</b><div>Ada Liu <time>16:42</time><br>Updated acceptance criteria. No change in scope.</div></div><div class="event"><b>SP</b><div>Sam Park <time>17:51</time><br>'+['Can you also document the undocumented endpoints?','Our investors want a bigger AI button.','Please revert the rollback.','See the linked documentation.'][issue]+'</div></div>'
 const tabs:Record<string,string>={Workspace:ticket,Chat:'<small>DIRECT MESSAGES &nbsp; / &nbsp; MANAGER</small><h3>Manager · Online</h3>'+['Hey','Are you there?','???',"Let’s jump on a quick call."].slice(0,s.step?4:1).map((m,i)=>'<div class="event"><b>JD</b><div>Manager <time>17:5'+(4+i)+'</time><br>'+m+'</div></div>').join('')+'<p>People Ops · Remember to have fun. We track it.</p>',Mail:'<small>INBOX &nbsp; / &nbsp; SECURITY</small><h3>Shared assets</h3><b>IT Operations · 15:26</b><p>Director keeps the gold pass on his desk. Spare mouse jiggler on the storage printer. Headphones one desk west of yours.</p><hr><p>Payroll · Your overtime request expired while awaiting approval.</p>',Calendar:'<small>MY CALENDAR</small><h3>Friday</h3>'+schedule.concat(s.step?'17:57 QUICK SYNC · Mandatory · No end time':'18:00 Go home').map(x=>'<div class="event">'+x+'</div>').join('')}
 overlay.innerHTML='<div class="desktop"><div class="window"><header>◢ &nbsp; Taskwell Workspace '+button('leave','Leave desk &nbsp; ×')+'</header><div class="workspace"><nav>'+Object.keys(tabs).map((x,i)=>button(x,['▥','◉','✉','▦'][i]+' &nbsp; '+x+(i===1?' &nbsp; <sup>'+(s.step?4:1)+'</sup>':'') )).join('')+'<h4>PLATFORM · '+(s.step?'4':'1')+'</h4>'+queue.slice(0,s.step?4:1).map((q,i)=>button('issue'+i,'TASK-'+(404+i)+' &nbsp; · &nbsp; '+q)).join('')+'</nav><article>'+tabs[tab]+'</article></div></div><footer>◢ &nbsp; Start &nbsp; | &nbsp; Systems Analyst <span>FRI &nbsp; '+times[s.step]+'</span></footer></div>'
 overlay.querySelector('[data-id="'+tab+'"]')?.classList.add('current')
 overlay.querySelector('[data-id="issue'+issue+'"]')?.classList.add('selected')
}
export function menu(page=''){
 let html=brand
 if(page==='settings'){
 html+='<h2>Settings</h2>'
 for(const [k,name] of Object.entries({sensitivity:'Mouse sensitivity',volume:'Volume',mute:'Mute',reduced:'Reduced motion',steady:'Reduced flashing',quality:'Render scale'})){
 const v=settings[k as keyof typeof settings]
 html+='<label>'+name+(typeof v==='boolean'?'<input id="'+k+'" type="checkbox" '+(v?'checked':'')+'>':'<input id="'+k+'" type="range" min="'+(k==='quality'?.5:k==='volume'?0:.2)+'" max="'+(k==='sensitivity'?3:1)+'" step="'+(k==='quality'?.25:.01)+'" value="'+v+'">')+'</label>'
 }
 }else if(page==='controls')html+='<h2>Controls</h2><p>W A S D &nbsp; Move &nbsp; / &nbsp; Mouse or arrows &nbsp; Look<br>Shift &nbsp; Sprint &nbsp; / &nbsp; C &nbsp; Crouch &nbsp; / &nbsp; F &nbsp; Flashlight<br>E &nbsp; Interact &nbsp; / &nbsp; J &nbsp; Mouse jiggler<br>Tab &nbsp; Tasks and map &nbsp; / &nbsp; Esc &nbsp; Pause<br>Break sight or work at your desk to evade the Manager.</p>'
 else if(page==='credits')html+='<h2>Credits</h2><p>A Taskwell employee experience.<br>Original procedural scenery, characters and sound.<br>Built with Three.js · TypeScript · Web Audio.</p>'
 else if(s.mode==='pause')html+='<h2>Shift paused</h2>'+button('resume','Resume',true)+button('settings','Settings')+button('reset','Restart from checkpoint')+button('main','Main menu')
 else html+=title+button('start','Start Shift &nbsp; →',true)+button('settings','Settings')+button('controls','Controls')+button('credits','Credits')
 overlay.innerHTML='<div class="menu">'+html+(page?button('back','← Back'):'')+'</div>'
}
overlay.oninput=e=>{
 const a=e.target as HTMLInputElement
 if(a.tagName==='SELECT'){
 a.value=a.querySelector('option')!.textContent!
 let response=overlay.querySelector('.review')
 if(!response){response=document.createElement('p');response.className='review';overlay.querySelector('.meta')!.after(response)}
 response.textContent='Review request declined. Please open a ticket to request permission to open a ticket.'
 return
 }
 Object.assign(settings,{[a.id]:a.type==='checkbox'?a.checked:+a.value})
 level(settings.mute?0:settings.volume)
 if(a.id==='quality')resize(settings.quality)
}
overlay.onclick=e=>{
 const id=(e.target as HTMLElement).closest('button')?.dataset.id
 if(!id||busy)return
 audio();fx(395,.09,.04)
 if(id==='start'||id==='reset'){checkpoint();lock()}
 else if(id==='resume'){s.mode='play';lock()}
 else if(id==='main')location.href=location.pathname
 else if(id==='again')location.reload()
 else if(id==='schedule'){overlay.querySelector('p')!.textContent='Invite sent to the entire company. Attendance mandatory.'; (e.target as HTMLElement).remove()}
 else if(id==='leave')leave()
 else if(id==='complete'&&s.step===0){
 busy=true;computer()
 setTimeout(()=>{busy=false;advance(1);computer();fx(555);setTimeout(()=>fx(830),380)},850)
 }else if(id==='close'&&s.step===7){leave();advance(8)}
 else if(s.mode==='pc'){if(id.startsWith('issue')){issue=Number(id.slice(-1));tab='Workspace'}else tab=id;computer()}
 else menu(id==='back'?'':id)
}
function end(){
 const promo=s.ending==='PROMOTION'
 overlay.innerHTML='<div class="end">'+(promo?'<div class="tie"></div>':'')+brand+'<h2>'+s.ending+'</h2><p>'+(promo?'Congratulations. This is your team now.':s.ending==='BURNOUT'?'You have been enrolled in a mandatory wellness webinar.':'Monday, 9 AM — Performance Review.')+'</p>'+(promo?button('schedule','Schedule a quick sync.',true):'')+button('again','Restart shift ↻')+'</div>'
}
export function ui(){
 if(last!==s.mode||s.mode==='end'&&overlay.querySelector('h2')?.textContent!==s.ending){
 last=s.mode;overlay.innerHTML=''
 if(['menu','pc','end','pause'].includes(last))document.exitPointerLock()
 if(last==='menu'||last==='pause')menu()
 if(last==='pc'){issue=0;tab='Workspace';computer()}
 if(last==='end')end()
 }
 el('dark').style.opacity=String(s.black)
 el('hud').hidden=!s.hud||!['play','cut','trailer'].includes(s.mode)
 if(el('hud').hidden)return
 const i=focus(),low=s.sanity<35
 const set=(id:string,v:string)=>{if(el(id).textContent!==v)el(id).textContent=v}
 set('call',s.callUntil>s.time&&s.mode==='play'?'Manager   /   Incoming Quick Call     [Y] Answer    [N] Decline':'')
 set('time',s.mode==='play'?'FRI   '+(low&&s.time%8<2?'17:66':times[s.step]):'')
 set('task',s.mode==='play'?tasks[s.step]:'')
 set('status',s.mode==='play'?[(s.sanity<95?'SANITY '+Math.ceil(s.sanity)+'%':''),(s.energy<99?'ENERGY '+Math.round(s.energy)+'%':''),s.crouch?'CROUCH':'',s.jig?'J · JIGGLER':''].filter(Boolean).join('   '):'')
 set('prompt',i<0||s.mode!=='play'?'':'E   /   '+(i>=10?(doors[i-10].b.open?'Close door':'Open door'):interactables[i][2]))
 set('speech',s.subUntil>s.time?s.sub:'')
 set('notice',s.tab?'TASKWELL WORKSPACE   /   FRIDAY\n'+tasks[s.step]+'\n\nWEST                                      EAST\n01 Design  ·  02 Coffee  ·  03 Sync  ·  04 Director\n─────────────────────────→ Lifts\nYour desk  ·  Open office  ·  05 Storage  ·  06 Servers\n\nYou are '+Math.round(Math.abs(pos.x))+' m '+(pos.x<0?'west':'east')+' of center.\nDesk lamp at −12 m.  Crouch behind desks.':s.until>s.time?s.toast:'')
 el('dot').hidden=s.mode!=='play'
}
