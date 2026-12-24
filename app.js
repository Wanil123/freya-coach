const $=s=>document.querySelector(s), main=$('main'), paths=['M3 11L12 3 21 11V21H15V14H9V21H3Z','M3 5Q7 3 12 6Q17 3 21 5V20Q17 18 12 21Q7 18 3 20ZM12 6V21','M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4ZM14 14H20V20H14Z','M4 20V11M12 20V4M20 20V8','M4 12H20M14 6L20 12 14 18','M21 12H4M11 5L4 12 11 19','M3 5Q23 3 20 16Q18 23 12 18Q5 11 3 19M4 5L7 10','M2 12Q12 -2 22 12Q12 26 2 12ZM9 12A3 3 0 1 0 15 12A3 3 0 1 0 9 12','M4 6H20V18H4ZM8 10H16V14H8Z','M4 13L10 19 21 5']
const icon=i=>'<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
let d={w:0,log:[]},tab=0,timer,ex,step
try{d=JSON.parse(localStorage.freyaCoach)||d}catch{}
function save(){try{localStorage.freyaCoach=JSON.stringify(d)}catch{$('#msg').textContent='Stockage indisponible. Exporte ton carnet avant de quitter.'}}
const parse=s=>{let t=document.createElement('div');t.innerHTML=s;return [...t.querySelectorAll('article')].map(a=>[a.firstChild.textContent,a.innerHTML.replace(/<h3>.*?<\/h3>/,'')])}
const weeks=parse(guide[2]),tasks=[['Le rappel',guide[1]],['Son prénom',guide[0]],...parse(guide[3])],pairs=[[1,2],[3,4],[5,4],[6,7],[8,9],[5,10],[7,6],[4,6]]
const moves=[
['Choisis une pièce tranquille. Garde les friandises cachées. Commence à un mètre.','Recule de deux pas pour l’inviter. Quand elle te rejoint facilement, dis « Ici » une fois juste avant de reculer.','À portée de main, dis « Oui » et offre trois petits morceaux près de ta jambe.','Dis « Libre ». Laisse-la repartir jouer. Réduis ton recul au fil des essais. Note chaque retour.'],
['Dis « Oui » et offre une croquette. Répète cinq fois pour créer l’association.','Quand elle regarde légèrement ailleurs, dis « Freya » une seule fois.','Dès qu’elle tourne la tête, dis « Oui » puis récompense.'],
...tasks.slice(2).map(x=>x[1].slice(3,-4).split(/(?<=\.) (?=[A-ZÀÉ])/))]
const day=()=>new Date().toLocaleDateString('fr-CA'),btn=(t,c,k='')=>'<button class="'+k+'" onclick="'+c+'">'+t+'</button>'
function item(i){let done=d.log.some(x=>x.i===i&&x.date===day());return btn('<i class=tile>'+icon(done?9:i===0?6:i===1?7:8)+'</i><span>'+tasks[i][0]+'<small>'+(done?'Fait aujourd’hui':'2 min · '+moves[i].length+' étapes')+'</small></span>'+icon(4),'openTask('+i+')','list')}
function panel(t,h){return '<details><summary>'+t+'</summary>'+h+'</details>'}
function go(n){
clearInterval(timer);tab=n;scrollTo(0,0);$('#week').textContent='Semaine '+(d.w+1)+' / 8 ⌄'
$('nav').innerHTML=['Aujourd’hui','Parcours','Exercices','Progrès'].map((x,i)=>btn(icon(i)+x,'go('+i+')',i===n?'on':'')).join('')
if(!n){let ids=[0,...pairs[d.w]],count=ids.filter(i=>d.log.some(x=>x.i===i&&x.date===day())).length
main.innerHTML='<section><div><small>ENTRAÎNEMENT DU JOUR</small><h1>'+weeks[d.w][0].split(' • ')[1]+'</h1><p>'+weeks[d.w][1].split('</b>')[0].slice(3)+'</p>'+btn('Rappel '+icon(4),'openTask(0)')+'</div><img src=freya.svg alt="Chiot courant dans les montagnes"></section><h2>Ma séance du jour · '+count+'/3</h2><progress max=3 value='+count+'></progress><div class=grid>'+ids.map(item).join('')+'</div>'+panel('Bien démarrer avec Freya',guide[0])+panel('Installer sur mon téléphone','Sur iPhone, ouvre cette page dans Safari, touche Partager, puis Sur l’écran d’accueil. Sur Android, ouvre le menu de Chrome puis Installer ou Ajouter à l’écran d’accueil. Utilise ensuite toujours la même icône pour retrouver tes séances.')}
if(n===1)main.innerHTML='<h1>Mon parcours</h1>'+guide[2].split('<article>')[0].split('</h2>')[1]+weeks.map(([t,h],i)=>'<article><h3>'+t+'</h3>'+h+btn(i===d.w?'Semaine active ✓':'Choisir cette semaine','d.w='+i+';save();go(0)',i===d.w?'mint':'primary')+'</article>').join('')+guide[2].split('</article>').pop()
if(n===2)main.innerHTML='<h1>Les exercices</h1>'+guide[3].split('</h2>')[1].split('<article>')[0]+'<div class=grid>'+tasks.map((_,i)=>item(i)).join('')+'</div>'+panel('Maison, soins et comportement',guide[4])+panel('Sources et méthodes',guide[5])
if(n===3)historyView()
if(n===4)main.innerHTML=control()
if(n===5)main.innerHTML=rewards()
if(n===6)main.innerHTML=duel()
if(n===1)main.querySelector('h1').insertAdjacentHTML('afterend',balance()+shortcuts())
if(n===2)main.querySelector('h1').insertAdjacentHTML('afterend',shortcuts())
if(!n)main.querySelector('section').insertAdjacentHTML('afterend','<div style="margin-top:14px">'+shortcuts()+'</div><h2>Défi facultatif</h2>'+item(base+focus[d.w]))
}
function drawing(i){
if(i>=11){
let symbols=['<circle cx="244" cy="81" r="9" fill="#da8c1c"/><path d="M219 74h-31l10-9m-10 9 10 9"/>','<path d="M224 113V20h48v93M224 20l29 14v79h-29Z" fill="#edaf68"/><circle cx="245" cy="75" r="3"/>','<path d="M205 81Q253 27 279 80Q253 113 205 81Z" fill="white"/><circle cx="245" cy="77" r="12" fill="#276653"/>','<rect x="110" y="111" width="117" height="15" rx="6" fill="#f0ac45"/>','<circle cx="247" cy="103" r="15" fill="#fa9959"/><path d="M229 69h42l-9-9m9 9-9 9"/>','<path d="M224 95l35-36m-24 0h24v24"/>']
return drawing(3).replace('</svg>','<g stroke="#205849" stroke-width="3" fill="none">'+symbols[i-11]+'</g></svg>')
}
let x=i===0?170-step*32:i===2?70:129
return '<svg class=art viewBox="0 0 300 140"><path d="M20 119H280" stroke="#72ad89" stroke-width="3"/><g stroke="#173f39" stroke-width="10" fill="none" stroke-linecap="round"><path d="M40 76L27 113M40 76L54 113"/><path stroke="#368369" stroke-width="23" d="M40 43V73"/><path stroke="#f0a16b" d="M40 49L60 66 87 60"/></g><circle cx="40" cy="22" r="15" fill="#d87c46"/><path d="M25 22Q20 -4 52 10L60 16H37V24Z" fill="#213835"/><g transform="translate('+x+' '+(i===3?8:0)+')" fill="#d98737" stroke="#563621" stroke-linejoin="round" stroke-width="4"><path d="M19 90L14 114M56 91L65 114M65 81Q94 90 93 60" fill="none" stroke-width="9"/><rect x="10" y="68" width="63" height="32" rx="15"/><path d="M0 53L7 31 19 47 38 30 35 67Q0 87 -9 61Z"/><circle cx="11" cy="56" r="2"/><circle cx="-7" cy="61" r="2"/><path d="M10 78L36 69" stroke="#fb6740" stroke-width="7"/></g>'+(i===0&&step<2?'<path d="M139 71H102L113 60M102 71L113 82" fill="none" stroke="#166246" stroke-width="4"/>':i===6?'<path d="M86 60Q111 125 153 72" stroke="#36564c" stroke-width="3" fill="none"/>':'<circle cx="96" cy="56" r="5" fill="#ffae27"/>')+'</svg>'
}
function openTask(i){ex=i;step=0;renderStep()}
const back=()=>btn(icon(5)+' Retour','go(tab)')
function renderStep(){scrollTo(0,0);let a=moves[ex]
main.innerHTML=back()+'<h1>'+tasks[ex][0]+'</h1>'+drawing(ex)+'<article><small>ÉTAPE '+(step+1)+' SUR '+a.length+'</small><progress max='+a.length+' value='+(step+1)+'></progress><div class=step>'+a[step]+'</div><div class=row>'+(step?btn('Précédent','step--;renderStep()','mint'):'')+btn(step===a.length-1?'Pratiquer':'Suivant',step===a.length-1?'practice()':'step++;renderStep()','primary')+'</div></article>'+(!ex?'<aside>Dehors, harnais et longe loin des routes. Si elle ignore le signal, rapproche-toi sans tirer et facilite le prochain essai.</aside>':'')+panel('Consignes complètes',tasks[ex][1])}
let attempts,seconds
function practice(){
attempts=[];seconds=120;scrollTo(0,0)
main.innerHTML=back()+'<h1>'+tasks[ex][0]+'</h1><div class=row><b id=time>2:00</b>'+btn('Démarrer','clock(this)','mint')+'</div><p>Minuteur facultatif. Arrête dès qu’elle fatigue.</p><select aria-label="Lieu"><option>Maison</option><option>Cour</option><option>Sortie calme</option><option>Avec distractions</option></select><label>Récompense utilisée<select id=food><option value=none>À préciser</option>'+foods.map(f=>'<option>'+f+'</option>').join('')+'</select></label><p>'+(ex>=base?modules[ex-base][1]:'Un signal, sans geste ni nourriture visible pour un essai autonome.')+'</p><div id=result></div><textarea placeholder="Distance, distraction, prochaine étape…" aria-label="Notes"></textarea>'+btn('Enregistrer la séance','finish()','wide primary')+panel('Revoir les étapes','<ol>'+moves[ex].map(x=>'<li>'+x+'</li>').join('')+'</ol>');scores()}
function clock(b){if(timer&&b.textContent==='Pause'){clearInterval(timer);b.textContent='Reprendre';return}b.textContent='Pause';timer=setInterval(()=>{seconds--;$('#time').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');if(!seconds){clearInterval(timer);b.textContent='Terminé';b.disabled=true}},1000)}
function scores(){let n=attempts.length,k=attempts.filter(x=>x==='Autonome').length;$('#result').innerHTML='<h3>'+n+'/5 essais</h3>'+attempts.join(' · ')+(n<5?'<div class=row>'+['Autonome','Aidé','Manqué'].map((v,i)=>btn(v,'add('+i+')',i?'mint':'primary')).join('')+'</div>':'')+(n?btn('Annuler le dernier','attempts.pop();scores()'):'')+(attempts.slice(-2).join()==='Manqué,Manqué'?'<aside>Pause. Rends le prochain exercice plus facile.</aside>':n===5?'<aside>'+ (k>=4?'Confirme sur un autre jour avant de progresser.':k===3?'Garde ce niveau.':'Réduis la difficulté.')+'</aside>':'')}
function add(i){attempts.push(['Autonome','Aidé','Manqué'][i]);scores()}
function finish(){if(!attempts.length)return alert('Note au moins un essai.');d.log.unshift({i:ex,date:day(),food:$('#food').selectedIndex?$('#food').value:'',place:$('select').value,a:attempts,note:$('textarea').value});save();go(3)}
function historyView(){main.innerHTML='<h1>Mes progrès</h1><p>'+d.log.length+' séance(s) enregistrée(s) sur cet appareil. Compare les résultats au même endroit.</p><select aria-label="Exercice" onchange="stats()"><option>Tous les exercices</option>'+tasks.map(x=>'<option>'+x[0]+'</option>').join('')+'</select><div id=stats></div>'+btn('Exporter le carnet','download()','primary');stats()}
function stats(){let i=$('select').selectedIndex-1,l=d.log.filter(x=>i<0||x.i===i);$('#stats').innerHTML=l.length?l.map(x=>'<article><small>'+x.date+' · '+x.place+(x.food?' · '+x.food:'')+'</small><h3>'+tasks[x.i][0]+'</h3>'+x.a.filter(y=>y==='Autonome').length+'/'+x.a.length+' sans aide<p>'+x.a.join(' · ')+'</p><div class=note></div></article>').join(''):'<aside>Aucune séance pour ce choix.</aside>';document.querySelectorAll('.note').forEach((e,j)=>e.textContent=l[j].note)}
function download(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([d.log.map(x=>[x.date,tasks[x.i][0],x.place,x.food||'',x.a.join(', '),x.note].join(' • ')).concat(d.duels).join('\n')],{type:'text/plain;charset=utf-8'}));a.download='Freya.txt';a.click()}
const modules=[
['Renoncer • À toi de choisir','Elle éloigne le museau du poing sans aide.',
'Ferme la main sur une croquette. Présente ton poing immobile sans donner d’ordre.',
'Laisse-la sentir. Dès qu’elle recule le museau, dis « Oui » et récompense avec l’autre main.',
'Quand elle y arrive facilement, entrouvre la main. Referme-la doucement si elle avance. Arrête si elle s’énerve.',
'Essaie ensuite avant le repas. Récompense une seconde de patience en posant sa gamelle, puis dis « Libre ».'],
['Attendre à la porte','Elle reste immobile une seconde malgré le mouvement de la porte.',
'Attache sa laisse et commence à une porte intérieure. Pose la main sur la poignée.',
'Récompense une seconde d’immobilité, même debout. Au prochain essai, tourne la poignée.',
'Entrouvre la porte. Si elle avance, referme doucement sans la coincer et reviens au geste précédent.',
'Dis « Libre » et passez ensemble. Garde toujours la laisse aux sorties extérieures.'],
['Voir puis décrocher','Elle regarde la distraction puis revient vers toi du regard spontanément.',
'En harnais et en laisse, reste assez loin d’un chien calme pour que Freya puisse observer sans se tendre.',
'Quand elle le regarde calmement, dis « Oui ». Donne une bouchée près de toi dès qu’elle se retourne.',
'Après plusieurs réussites, attends un instant avant de dire « Oui ». Si elle revient du regard toute seule, marque et récompense.',
'Si elle fixe, tire, aboie ou se fige, éloignez-vous en arc de cercle. Recommence plus loin. Ne cherche pas à provoquer une poursuite.'],
['Se détendre au tapis','Elle reste souple et détendue pendant la durée choisie.',
'Choisis un tapis loin du passage. Récompense les pattes sur le tapis puis le coucher volontaire.',
'Pose doucement une croquette entre ses pattes. Commence par une seconde si nécessaire, puis dis « Libre ».',
'Essaie progressivement 5, 15 et 30 secondes, puis 1, 3 et 5 minutes sur plusieurs semaines. Alterne avec des durées faciles.',
'Ajoute un seul mouvement de cuisine ou un visiteur éloigné. Réduis la durée. Récompense aussi les quatre pattes au sol pendant l’accueil.'],
['Laisse ou donne','Sur un seul signal, elle se détourne ou relâche. Note le mot travaillé.',
'Choisis un seul mot par série. « Laisse » avant la prise. « Donne » quand elle tient déjà l’objet.',
'Pour « Laisse », couvre une croquette au sol avec la main. Récompense le regard qui se détourne avec une autre croquette. Ajoute le mot juste avant ce geste quand elle a compris.',
'Pour « Donne », propose un échange contre mieux avec un jouet peu précieux. Marque le relâchement, récompense et rends souvent le jouet. Ajoute le mot avant l’échange.',
'Ne poursuis pas Freya. Si elle se raidit ou grogne, recule, évite toute confrontation et fais-toi aider par un professionnel.'],
['Le signal « Libre »','Elle patiente brièvement puis repart sur le mot.',
'Choisis une position facile au calme. Récompense Freya sur place après une seconde.',
'Dis « Libre » une seule fois, puis invite-la à avancer. L’accès au jeu ou aux odeurs sert aussi de récompense.',
'Réduis ton geste. Essaie avec une balle immobile puis qui roule doucement dans un lieu sécurisé. Si elle part trop tôt, simplifie.',
'Pendant une pause du jeu, rappelle-la à courte distance. Récompense généreusement puis libère-la pour reprendre le jeu.']]
const base=tasks.length
modules.forEach(([name,goal,...steps])=>{
 tasks.push([name,'<p>'+goal+'</p><ol>'+steps.map(x=>'<li>'+x+'</li>').join('')+'</ol>'])
 moves.push(steps)
})
const focus=[0,5,1,3,4,2,2,5]
function shortcuts(){
 return '<div class=row>'+btn('Autocontrôle','go(4)','mint')+btn('Récompenses','go(5)','mint')+'</div>'
}
function balance(){
 return panel('Répartition suggérée des séances','<p>Sur 20 petits moments répartis à ton rythme. Ajuste selon les difficultés et le repos de Freya.</p>'+['Rappel','Autocontrôle','Attention','Marche en laisse','Calme','Obéissance et positions'].map((x,i)=>{
 let p=[30,25,15,10,10,10][i]
 return '<div>'+x+' · '+p+' % ('+p/5+'/20)<progress max=30 value='+p+'></progress></div>'
 }).join(''))
}
function control(){
 return '<h1>Contrôle des impulsions</h1><p>Apprendre à faire une pause avant d’agir. Une réussite devant la gamelle ne garantit pas le même réflexe en promenade. Travaille chaque situation séparément.</p><small>À ESSAYER CETTE SEMAINE</small>'+item(base+focus[d.w])+'<h2>Les six ateliers</h2>'+modules.map((m,i)=>item(base+i)).join('')+
 panel('Huit situations du quotidien',['Porte • Attendre « Libre »','Repas • Patienter sans bondir','Chien • Revenir du regard','Écureuil • Faire demi-tour en laisse avant la poursuite','Visiteur • Garder les pattes au sol','Balle • Attendre avant de partir','Nourriture trouvée • Se détourner','Jeu • Revenir puis repartir'].map((x,i)=>btn(x,'openTask('+[12,11,13,7,14,16,15,0][i]+')','list')).join(''))+
 balance()+panel('Études et méthode','<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4154138/">Bray et coll., 2014</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5443147/">Étude de 2017</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/37535517/">Méta-analyse de 2023</a> · <a href="https://www.dogstrust.org.uk/dog-advice/training/basics/staying-calm-around-distractions">Dogs Trust</a>')+btn('Choisir une récompense','go(5)','primary wide')
}
const foods=['Croquettes','Poulet cuit','Zuke’s poulet','Crumps’ canard','Crumps’ agneau','Jeu','Renifler']
const foodOptions=foods.slice(0,5).map(f=>'<option>'+f+'</option>').join('')
const products=[
['Exceptionnel','Poitrine bien cuite, nature, sans peau, os, sel, ail ni oignon. Conserve au froid. Pour un rappel difficile, offre 3 à 5 minuscules morceaux successifs si elle adore ça.'],
['Supérieur · 2 kcal/pièce','Tendre et divisible. Poulet, riz, avoine et sucre de canne entre autres. Un quart vaut environ 0,5 kcal.','fr-CA/gateries-dentrainement-mini-naturals-a-la-recette-de-poulet-pour-chiens-170-g-1046386.html'],
['Supérieur · 3 kcal/pièce','Canard en premier, texture moelleuse. Sept ingrédients dont riz brun et avoine.','en-CA/mini-trainer-duck-for-dogs-1046599.html'],
['Supérieur · 3 kcal/pièce','Agneau en premier, texture tendre. Sept ingrédients dont riz brun et avoine.','fr-CA/mini-gateries-dentrainement-a-lagneau-pour-chiens-1046600.html'],
['Standard','Prélève-les dans sa ration pour les positions et les exercices faciles à la maison.']]
const basket=['Zuke’s au poulet','Crumps’ au canard','Poitrine de poulet','Pochette à compartiments','Jouet de traction souple']
d.basket??=[]
d.duels??=[]
function rewards(){
return '<h1>Récompenses</h1><p>À la maison, commence avec la ration. En promenade, essaie une bouchée tendre. Réserve sa préférée au rappel difficile. Le jeu et le droit de renifler comptent aussi.</p>'+
btn('Tester ses préférences','go(6)','primary wide')+
'<h2>Les cinq options</h2>'+products.map(([level,info,url],i)=>panel(foods[(i+1)%5]+'<br><small>'+level+'</small>','<p>'+info+'</p>'+(url?'<a target=_blank rel=noopener href="https://www.mondou.com/'+url+'">Voir chez Mondou ↗</a>':''))).join('')+
'<aside>Garde les extras sous 10 % des calories quotidiennes. Introduis une nouveauté à la fois. Vérifie les calories sur le sac et demande au vétérinaire les besoins de Freya en croissance.</aside>'+
panel('À éviter','Évite hot-dogs, bacon, charcuteries salées, excès de fromage et de foie. Écarte os cuits et viandes crues, même lyophilisées. Coupe les morceaux à la taille d’un petit pois ou moins et surveille la mastication.')+
panel('Mon panier de départ',basket.map((x,i)=>'<label style="display:block;padding:10px"><input type=checkbox '+(d.basket[i]?'checked':'')+' onchange="d.basket['+i+']=this.checked;save()"> '+x+'</label>').join(''))+
panel('Sources','<a href="https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-dog-v2.pdf">Nutrition WSAVA</a> · <a href="https://www.canada.ca/en/public-health/services/food-safety/pet-food-treats.html">Santé Canada</a> · <a href="https://www.dogstrust.org.uk/dog-advice/training/techniques/positive-reinforcement-training-with-rewards">Dogs Trust</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/37414742/">Étude sur les préférences</a>')}
function duel(){
let t=d.test
return btn('Retour aux récompenses','go(5)','mint')+'<h1>Le choix de Freya</h1><p>Fais-lui goûter chaque aliment séparément. Présente ensuite deux petits morceaux de même taille, un dans chaque main. Note son premier choix. Répartis les cinq essais sur plusieurs séances.</p>'+
(t?current(t):'<label>Option A<select id=a>'+foodOptions+'</select></label><label>Option B<select id=b>'+foodOptions.replace('<option>Poulet','<option selected>Poulet')+'</select></label><p id=error></p>'+btn('Commencer','startTest()','primary wide'))+
'<h2>Comparaisons terminées</h2>'+(d.duels.map(x=>'<article>'+x+'</article>').join('')||'Aucun résultat pour le moment.')+'<p>Compare ensuite les gagnants entre eux. Lors du rappel, note la récompense utilisée et compare les retours sans aide dans des conditions similaires.</p>'+btn('Travailler le rappel','openTask(0)','mint wide')}
function startTest(){
let a=$('#a').value,b=$('#b').value
if(a===b){$('#error').textContent='Choisis deux options différentes.';return}
d.test={pair:[a,b],votes:[]};save();go(6)
}
function current(t){
let n=t.votes.length,left=n%2
return '<article><small>ESSAI '+(n+1)+' / 5</small><p>Place les aliments comme indiqué. Les côtés alternent à chaque essai.</p><div class=row>'+[left,1-left].map((i,j)=>btn((j?'Droite':'Gauche')+'<br>'+t.pair[i],'vote('+i+')','mint')).join('')+'</div><p>Si elle hésite, fais une pause. Le test reste enregistré.</p>'+(n?btn('Annuler le dernier choix','d.test.votes.pop();save();go(6)'):'')+btn('Changer les options','if(confirm(&quot;Recommencer cette série ?&quot;)){delete d.test;save();go(6)}')+'</article>'
}
function vote(i){
let t=d.test;t.votes.push(i)
if(t.votes.length===5){
let k=t.votes.reduce((a,b)=>a+b,0)
d.duels.unshift(day()+' · '+t.pair[0]+' '+(5-k)+'/5 · '+t.pair[1]+' '+k+'/5 — Préférence pour '+t.pair[Number(k>2)])
delete d.test
}
save();go(6)
}
go(0)
if(location.protocol==='https:'&&'serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js')

