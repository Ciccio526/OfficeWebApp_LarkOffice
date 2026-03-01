import axios, { AxiosError, type Method } from "axios";

export class ApiError extends Error {
  status: number;
  data?: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.status = status;
    this.data = data;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

const api = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
});

export async function request<Req = undefined, Res = unknown>(
  endpoint: string,
  options?: {
    method?: Method;
    body?: Req;
    params?: Record<string, unknown>;
  }
): Promise<Res> {
  try {
    const response = await api.request<Res>({
      url: endpoint,
      method: options?.method ?? "GET",
      data: options?.body,
      params: options?.params,
    });

    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      const status = error.response?.status ?? 500;
      const data = error.response?.data;

      const message =
        data?.error ??
        error.message ??
        `Request failed with status code ${status}`;

      throw new ApiError(message, status, data);
    }

    throw error;
  }
}
