// Shared documentation checklist for the interactive and synthetic overnight reports.
(function(root){
  const areas = {
    "Pre-procedure":["In Facility","In Pre-Procedure","Nurse Prep Complete","Pre-Procedure Complete","OR Ready"],
    "Intra-op":["In Room/Procedure Room","Procedure Start","Incision","Closing","Procedure End","Patient OUT of Room","Room Cleanup Complete"],
    "Anesthesia":["Anesthesia MD Ready","Equipment Check","Anesthesia Start","Induction","Anesthesia Ready","Extubation/SGA removal","Anesthesia End"],
    "PACU":["In PACU","D/C Criteria Met-PACU/Higher Level of Care","PACU End"],
    "Phase II":["In Phase II","D/C Criteria Met-Ph II","Out of Phase II"]
  };
  const names=Object.keys(areas);
  const labels=Object.values(areas).flat();
  const headers=names.map(name=>name+" review").concat(labels);
  function check(read,format){
    const issues=[],statuses=[],times=[];
    const recorded=Object.fromEntries(labels.map(label=>[label,read(label)]));
    for(const name of names){
      const fields=areas[name];
      const missingPath=(name==="PACU"||name==="Phase II") && !fields.some(label=>Number.isFinite(recorded[label]));
      const gaps=[];
      let previous=-Infinity;
      for(const label of fields){
        const time=recorded[label];
        times.push(Number.isFinite(time)?format(time):"—");
        if(!Number.isFinite(time))gaps.push(label+" missing");
        else {
          if(time<previous)gaps.push(label+" out of order");
          previous=time;
        }
      }
      statuses.push(missingPath?"No pathway data":gaps.length?"Needs review":"Checks passed");
      if(!missingPath && gaps.length)issues.push(name+" — "+gaps.join(", "));
    }
    return {statuses,times,issues,values:statuses.concat(times)};
  }
  root.billingAreas={check,headers,names};
})(typeof module==="object" ? module.exports : window);
