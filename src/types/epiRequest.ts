export type EPIRequestStatus = 'pendente' | 'aprovada';

export interface EPIRequestItem {
  id: string;
  epiName: string;
  quantity: number;
  requestDate: string;
  status: EPIRequestStatus;
}
