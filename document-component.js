'use strict';
/* Pure document component. No DOM, storage, network, or application state. */
const DocumentComponent=Object.freeze({
 create(documents,{id,title,caseId,version},caseIds){
  if(!id||documents.some(d=>d.id===id))throw Error('Идентификатор документа отсутствует или занят');
  if(!caseIds.includes(caseId))throw Error('Связанное обращение не найдено');
  if(!title?.trim()||!version?.name)throw Error('Не заполнены данные документа');
  return [...structuredClone(documents),{id,title:title.trim(),caseId,versions:[{...structuredClone(version),number:1}]}];
 },
 addVersion(documents,id,version){
  if(!version?.name)throw Error('Не указана новая редакция');
  const next=structuredClone(documents),doc=next.find(d=>d.id===id);
  if(!doc)throw Error('Документ не найден');
  doc.versions.push({...structuredClone(version),number:doc.versions.length+1});return next;
 },
 history(documents,id){const d=documents.find(d=>d.id===id);if(!d)throw Error('Документ не найден');return structuredClone(d.versions)},
 current(documents,id){return this.history(documents,id).at(-1)},
 version(documents,id,number){const v=this.history(documents,id).find(v=>v.number===number);if(!v)throw Error('Версия не найдена');return v}
});
