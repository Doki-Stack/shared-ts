import type { ErrorEnvelope } from './errors.js';

export interface ApiResponse<T> {
  data?: T;
  error?: ErrorEnvelope;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  page_size: number;
}
