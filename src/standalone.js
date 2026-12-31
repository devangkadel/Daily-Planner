/* Only used by local.html. Outside claude.ai there is no window.claude, so this provides
   file downloads (PDF report, backup, CSV, calendar file). Data stays in localStorage. */
if(!window.claude)window.claude={use:async name=>name!=='downloads'?null:{save:async({filename,data})=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.download=filename;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000);return{status:'saved'}}}};
