import axios, { AxiosInstance, AxiosResponse } from 'axios';

export default abstract class BaseService {
  protected api: AxiosInstance;

  constructor(baseURL: string) {
    this.api = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  abstract find<T = any>(resource: string): Promise<AxiosResponse<T>>;
  abstract findById<T = any>(resource: string, id: any): Promise<AxiosResponse<T>>;
}
