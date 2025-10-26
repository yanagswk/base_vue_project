import { HttpClient } from '@/api/http-client';

const httpClient = new HttpClient({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    apiKey: 'xxxxxxxxxxxxxxxxxxxxxxxxxx',
  },
});

export type UserResponse = {
  id: number;
  code: string;
  name: string;
  status: number;
};

/**
 * ユーザー一覧を取得
 *
 * @param {string} name
 * @returns {Promise<UserResponse[]>}
 */
export const fetchUsers = async (name: string): Promise<UserResponse[]> => {
  return await httpClient.get('/users', {
    params: { name },
  });
};
