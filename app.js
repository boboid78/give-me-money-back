const form=document.getElementById('claim-form');
const result=document.getElementById('result');
const letterBox=document.getElementById('letter');
document.getElementById('year').textContent=new Date().getFullYear();
const rights={
 faulty:"Under the Consumer Rights Act 2015, goods supplied by a trader must generally be of satisfactory quality, fit for purpose and as described. The remedy available depends on the circumstances and timing, and may include a short-term right to reject, repair or replacement.",
 refund:"Please explain the basis on which the refund is due and refer to the original purchase, cancellation or return. The applicable rights depend on the reason for the refund and the terms and circumstances of the transaction.",
 service:"Under the Consumer Rights Act 2015, a trader must generally perform a service with reasonable care and skill. Depending on the circumstances, remedies may include repeat performance or a price reduction.",
 cancel:"Cancellation rights depend on the type of contract, how it was made, the timing and any applicable exceptions. Please identify the cancellation terms and explain why you believe the charge or refusal is not justified.",
 billing:"Please provide an itemised explanation of the charge and correct any billing error. If I have paid more than was properly due, I request repayment of the overpaid amount.",
 delivery:"Where goods have not been delivered as agreed, the trader may be responsible for resolving the problem. The appropriate remedy depends on the agreed delivery date and the circumstances."
};
function value(id){return document.getElementById(id).value.trim()}
function makeLetter(){
 const category=value('category'), company=value('business'), date=value('date'), amount=value('amount'), story=value('story'), outcome=value('outcome'), name=value('name'), email=value('email');
 const include=document.getElementById('include-rights').checked;
 const today=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
 const money=amount?'£'+Number(amount).toFixed(2):'the amount paid';
 return `${name}\n${email?email+'\n':''}${today}\n\nCustomer Services\n${company}\n\nSubject: Formal complaint – request for ${outcome.toLowerCase()}\n\nDear Customer Services,\n\nI am writing to make a formal complaint about ${company}${date?' concerning an incident on or around '+new Date(date+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):''}. The amount involved is ${money}.\n\n${story}\n\n${include&&rights[category]?rights[category]+'\n\n':''}In light of the above, I am asking you to provide the following resolution: ${outcome.toLowerCase()}.\n\nPlease treat this as a formal complaint and provide a substantive written response within 14 days. If you do not agree with my request, please explain your position clearly, identify the relevant terms or rules on which you rely and tell me how I can escalate the complaint.\n\nI hope this can be resolved promptly and amicably. I look forward to hearing from you.\n\nYours faithfully,\n\n${name}`;
}
form.addEventListener('submit',async e=>{
 e.preventDefault();
 const btn=document.getElementById('generate');btn.disabled=true;btn.textContent='Creating your letter…';
 try{
  const payload={category:value('category'),business:value('business'),date:value('date'),amount:value('amount'),story:value('story'),outcome:value('outcome'),name:value('name'),email:value('email'),includeRights:document.getElementById('include-rights').checked};
  let draft;
  try{const res=await fetch('/api/complaint',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});if(res.ok){const data=await res.json();draft=data.letter;}}catch(_){}
  letterBox.textContent=draft||makeLetter();
  result.hidden=false;result.scrollIntoView({behavior:'smooth',block:'start'});
 }finally{btn.disabled=false;btn.innerHTML='Create my complaint letter <span>→</span>';}
});
document.getElementById('copy').addEventListener('click',async()=>{await navigator.clipboard.writeText(letterBox.innerText);document.getElementById('copy').textContent='Copied ✓';});
document.getElementById('download').addEventListener('click',()=>{const blob=new Blob([letterBox.innerText],{type:'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='my-complaint-letter.txt';a.click();URL.revokeObjectURL(a.href);});
document.getElementById('print').addEventListener('click',()=>{const w=window.open('','_blank');w.document.write('<pre style="white-space:pre-wrap;font:16px/1.7 Georgia;padding:35px">'+letterBox.innerText.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))+'</pre>');w.document.close();w.print();});
