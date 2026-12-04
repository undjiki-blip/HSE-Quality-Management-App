import type { HseRecord } from '../types/records';
const KEY='hse-quality.records.v1';
const SEED:HseRecord[]=[
{id:'seed-i-01',kind:'Inspection',title:'Inspection des extincteurs — atelier',status:'À vérifier',site:'Douala — Bonabéri',owner:'A. Nguemo',dueDate:'2026-12-10',updatedAt:'2026-12-02T09:00:00Z',details:'Vérifier les dates de maintenance.'},
{id:'seed-a-01',kind:'Action corrective',title:'Sécuriser le passage piéton',status:'En retard',site:'Douala — Bonabéri',owner:'M. Tchoumi',dueDate:'2026-12-01',updatedAt:'2026-12-03T10:00:00Z',details:'Action issue d’une inspection.'},
{id:'seed-n-01',kind:'Incident',title:'Presque-accident — zone de chargement',status:'En cours',site:'Yaoundé — Centre',owner:'C. Mbarga',dueDate:'2026-12-12',updatedAt:'2026-12-03T14:00:00Z',details:'Déclaration à analyser.'},
{id:'seed-d-01',kind:'Document',title:'Politique santé et sécurité',status:'Clôturé',site:'Tous les sites',owner:'Responsable HSE',dueDate:null,updatedAt:'2026-11-28T08:30:00Z',details:'Document de démonstration.'}
];
function read(){const raw=localStorage.getItem(KEY);if(!raw){localStorage.setItem(KEY,JSON.stringify(SEED));return [...SEED];}return JSON.parse(raw) as HseRecord[];}
export const recordRepository={
 async list(){return read().sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));},
 async create(input:{kind:HseRecord['kind'];title:string;site:string;owner:string;dueDate:string|null;details:string}){const record:HseRecord={...input,id:crypto.randomUUID(),status:'Ouvert',updatedAt:new Date().toISOString()};localStorage.setItem(KEY,JSON.stringify([record,...read()]));return record;},
 async updateStatus(id:string,status:HseRecord['status']){localStorage.setItem(KEY,JSON.stringify(read().map(r=>r.id===id?{...r,status,updatedAt:new Date().toISOString()}:r)));}
};
