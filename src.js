import {analyzeURL} from './engine.js';
const $ = id => document.getElementById(id);
function render(raw){
  $('error').textContent=''; $('result').hidden=true;
  try{
    const data=analyzeURL(raw);
    $('score').textContent=data.score;
    $('dial').style.setProperty('--score',`${data.score}%`);
    $('dial').style.setProperty('--ring',data.score>=50?'#ff8181':data.score>=20?'#ffc071':'#66e3c4');
    $('level').textContent=data.level;
    $('destination').textContent=`Parsed host: ${data.host} · ${data.scheme.toUpperCase()}`;
    $('summary').textContent=`${data.checks.filter(r=>r.flagged).length} of ${data.checks.length} indicators detected. Not a probability of phishing.`;
    $('checks').replaceChildren(...data.checks.map(r=>{
      const row=document.createElement('div');row.className='check';
      const title=document.createElement('strong');title.textContent=r.name;
      const status=document.createElement('span');status.className=r.flagged?'flag':'clear';status.textContent=r.flagged?`FLAGGED +${r.weight}`:'Not detected';
      const detail=document.createElement('p');detail.textContent=r.detail;row.append(title,status,detail);return row;
    }));
    $('result').hidden=false;
  }catch(e){$('error').textContent=e.message;}
}
$('form').addEventListener('submit',e=>{e.preventDefault();render($('url').value);});
document.querySelectorAll('[data-example]').forEach(b=>b.addEventListener('click',()=>{$('url').value=b.dataset.example;render(b.dataset.example);}));
