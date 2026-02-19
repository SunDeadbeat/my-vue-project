import { AxiosResponse } from 'axios';
import BaseService from './BaseService';

class CharactersService extends BaseService {
  constructor() {
    super('https://thesimpsonsapi.com/api');
  }

  find<T = any>(resource: string): Promise<AxiosResponse<T>> {
    return this.api.get<T>(resource);
  }

  findById<T = any>(resource: string, id: any): Promise<AxiosResponse<T>> {
    return this.api.get<T>(`${resource}/${id}`);
  }
}

export default new CharactersService();
