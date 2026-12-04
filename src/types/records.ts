export type RecordKind = 'Inspection' | 'Action corrective' | 'Incident' | 'Document' | 'Audit' | 'Formation' | 'Exigence réglementaire';
export type RecordStatus = 'Ouvert' | 'En cours' | 'Clôturé' | 'À vérifier' | 'En retard';
export interface HseRecord { id: string; kind: RecordKind; title: string; status: RecordStatus; site: string; owner: string; dueDate: string | null; updatedAt: string; details: string; }
export const RECORD_KINDS: RecordKind[] = ['Inspection','Action corrective','Incident','Document','Audit','Formation','Exigence réglementaire'];
export const RECORD_STATUSES: RecordStatus[] = ['Ouvert','En cours','Clôturé','À vérifier','En retard'];
