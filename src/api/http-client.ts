import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from 'axios';

/**
 * HttpClient 設定用type
 */
type HttpClientConfig = {
  /** API のベース URL */
  baseURL: string;
  /** リクエストヘッダー */
  headers?: Record<string, string>;
  /** タイムアウト（ミリ秒） */
  timeout?: number;
};

/**
 * Axios をラップした HTTP クライアント
 */
export class HttpClient {
  /** axiosインスタンス */
  private axiosInstance: AxiosInstance;

  /**
   * HttpClient のインスタンスを作成します
   *
   * @param config - クライアント設定
   * @param config.baseURL - API のベース URL
   * @param config.headers - リクエストヘッダー（任意）
   * @param config.timeout - タイムアウト時間（ミリ秒、任意、デフォルト 20000）
   */
  constructor(config: HttpClientConfig) {
    this.axiosInstance = axios.create({
      baseURL: config.baseURL,
      headers: config.headers || {
        'Content-Type': 'application/json',
      },
      timeout: config.timeout || 20000,
    });
    this.setupInterceptors();
  }

  /**
   * リクエスト・レスポンスのインターセプターを設定
   */
  private setupInterceptors() {
    // リクエスト前処理
    this.axiosInstance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        return config;
      },
      (error: AxiosError) => {
        return Promise.reject(error);
      }
    );

    // レスポンス後処理
    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error: AxiosError) => {
        console.error(error.response || error);
        return Promise.reject(error);
      }
    );
  }

  /**
   * GET リクエスト
   * @param url - リクエスト URL
   * @param config - Axios リクエスト設定（任意）
   * @returns レスポンスデータ
   */
  public get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.axiosInstance.get<T>(url, config).then((response) => response.data);
  }

  /**
   * POST リクエスト
   * @param url - リクエスト URL
   * @param data - 送信データ
   * @param config - Axios リクエスト設定（任意）
   * @returns レスポンスデータ
   */
  public post<T, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig): Promise<T> {
    return this.axiosInstance.post<T>(url, data, config).then((response) => response.data);
  }

  /**
   * PUT リクエスト
   * @param url - リクエスト URL
   * @param data - 送信データ
   * @param config - Axios リクエスト設定（任意）
   * @returns レスポンスデータ
   */
  public put<T, D = unknown>(url: string, data?: D, config?: AxiosRequestConfig): Promise<T> {
    return this.axiosInstance.put<T>(url, data, config).then((response) => response.data);
  }

  /**
   * DELETE リクエスト
   * @param url - リクエスト URL
   * @param config - Axios リクエスト設定（任意）
   * @returns レスポンスデータ
   */
  public delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.axiosInstance.delete<T>(url, config).then((response) => response.data);
  }
}
