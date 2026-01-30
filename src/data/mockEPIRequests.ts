import { EPIRequestItem } from '../types/epiRequest';

export const mockEPIRequests: EPIRequestItem[] = [
  {
    id: '1',
    epiName: 'Capacete de Segurança',
    quantity: 1,
    requestDate: '2025-01-20T10:00:00Z',
    status: 'pendente',
  },
  {
    id: '2',
    epiName: 'Luva de Proteção',
    quantity: 2,
    requestDate: '2025-01-18T14:30:00Z',
    status: 'aprovada',
  },
  {
    id: '3',
    epiName: 'Óculos de Proteção',
    quantity: 1,
    requestDate: '2025-01-15T09:00:00Z',
    status: 'pendente',
  },
  {
    id: '4',
    epiName: 'Botina de Segurança',
    quantity: 1,
    requestDate: '2025-01-10T08:00:00Z',
    status: 'aprovada',
  },
  {
    id: '5',
    epiName: 'Protetor Auricular',
    quantity: 3,
    requestDate: '2025-01-08T11:00:00Z',
    status: 'aprovada',
  },
];
