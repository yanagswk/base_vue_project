import { HttpClient } from '@/api/http-client';

const httpClient = new HttpClient({
  baseURL: import.meta.env.VITE_S3_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export type FileResponse = {
  message: string;
};

/**
 * s3からファイルを取得
 *
 * @returns {Promise<FileResponse>}
 */
export const fetchFileData = async (): Promise<FileResponse> => {
  return await httpClient.get('/my-bucket/sample.json');
};
