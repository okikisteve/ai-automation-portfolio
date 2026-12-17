const txt=v=>typeof v==="string"?v.trim():"";
function qualifyLead({business,service,budget,consent}={}){
 const b=txt(business),s=txt(service),n=Number(budget);
 if(!b||b.length>100||!["Customer support","Sales follow-up","Reporting","Workflow automation"].includes(s)||String(budget??"").trim()===""||!Number.isFinite(n)||n<0||n>1e9)return {status:"Invalid input",next:"Check the business name, service and budget."};
 if(consent!==true)return {status:"Hold — consent required",next:"Do not save or contact the lead."};
 const priority=n>=500000?"High":n>=150000?"Standard":"Nurture";
 return {status:"Ready for human review",priority,business:b,service:s,estimatedBudgetNGN:n,next:priority==="High"?"Assign a discovery call for approval.":"Prepare a helpful follow-up for approval.",externalAction:false};
}
function triageRequest({category,description,urgent,consent}={}){
 const d=txt(description);if(!["Order","Billing","General","Complaint","Privacy/security"].includes(category)||!d||d.length>500)return {status:"Invalid input",next:"Choose a category and enter a short fictional request."};
 if(consent!==true)return {status:"Hold — consent required",next:"Do not save or forward this request."};
 const priority=category==="Privacy/security"||urgent===true?"Urgent":category==="Complaint"||category==="Billing"?"High":"Normal";
 const queue={"Order":"Sales support","Billing":"Finance review","General":"Customer care","Complaint":"Customer care lead","Privacy/security":"Security reviewer"}[category];
 return {status:"Ready for human review",priority,queue,draft:category==="Privacy/security"?"Thank you for reporting this concern. A designated reviewer should assess it securely.":"Thank you for contacting us. Our team will review your request and confirm the next steps.",next:"Review the suggested route and draft before taking any action.",externalAction:false};
}
function summarizeOperations({received,closed,overdue,minutesBefore,minutesAfter}={}){
 const v=[received,closed,overdue,minutesBefore,minutesAfter],n=v.map(Number);
 if(v.some(x=>String(x??"").trim()==="")||n.some(x=>!Number.isFinite(x)||x<0||x>1e9)||n.slice(0,3).some(x=>!Number.isInteger(x))||n[1]>n[0]||n[2]>n[0]-n[1]||n[3]<=0)return {status:"Invalid input",next:"Use non-negative figures; closed plus overdue cannot exceed received; baseline time must be positive."};
 const [r,c,o,b,a]=n,open=r-c,rate=r?Math.round(c/r*1000)/10:null,change=Math.round((b-a)*10)/10;
 return {status:"Draft report — human review required",received:r,closed:c,open,overdue:o,completionRatePercent:rate,minutesSavedPerTask:change,estimatedHoursSavedAcrossClosedTasks:Math.round(change*c/60*100)/100,next:o>0?"Review overdue tasks and confirm ownership.":"Review the report and validate baseline assumptions.",externalAction:false};
}
function dispatch(input){if(!input||typeof input!=="object"||!input.payload||typeof input.payload!=="object"||Array.isArray(input.payload))return {status:"Invalid input",externalAction:false}; const f={lead:qualifyLead,support:triageRequest,report:summarizeOperations};return Object.hasOwn(f,input.kind)?{...f[input.kind](input.payload),externalAction:false}:{status:"Unknown demonstration",externalAction:false};}
export {qualifyLead,triageRequest,summarizeOperations,dispatch};
