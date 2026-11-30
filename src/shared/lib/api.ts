function resolveApiBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/+$/, "");
  }
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "127.0.0.1") {
      return "http://127.0.0.1:8081/api";
    }
    if (host !== "localhost") {
      return "/backend-api";
    }
  }
  return "http://localhost:8081/api";
}

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8081/api";

export interface ApiEnvelope<T> {
  success: boolean;
  code?: string;
  message?: string;
  data: T;
}

export class ApiError extends Error {
  code?: string;
  status?: number;

  constructor(message: string, code?: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
  }
}

export async function apiRequestWithMeta<T>(
  path: string,
  options: RequestInit = {}
): Promise<{ data: T; message?: string }> {
  const headers = new Headers(options.headers || {});
  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const res = await fetch(`${resolveApiBaseUrl()}${normalizedPath}`, {
    ...options,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  let payload: ApiEnvelope<T> | null = null;
  try {
    payload = await res.json();
  } catch {
    payload = null;
  }

  if (!res.ok || (payload && payload.success === false)) {
    let detailedError: string | undefined;
    if (
      payload?.data &&
      typeof payload.data === "object" &&
      !Array.isArray(payload.data)
    ) {
      const firstFieldMsg = Object.values(
        payload.data as Record<string, unknown>
      ).find((val): val is string => typeof val === "string" && val.trim().length > 0);
      if (firstFieldMsg) {
        detailedError = firstFieldMsg;
      }
    }
    const errorMsg =
      detailedError ||
      payload?.message ||
      `Yêu cầu thất bại (HTTP ${res.status})`;
    const errorCode = payload?.code;
    throw new ApiError(errorMsg, errorCode, res.status);
  }

  return {
    data: (payload ? payload.data : (null as unknown as T)),
    message: payload?.message,
  };
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const result = await apiRequestWithMeta<T>(path, options);
  return result.data;
}

export async function apiDownloadFile(
  path: string,
  fallbackFilename: string,
  options: RequestInit = {}
): Promise<void> {
  const headers = new Headers(options.headers || {});
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const res = await fetch(`${resolveApiBaseUrl()}${normalizedPath}`, {
    ...options,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  if (!res.ok) {
    let errorMsg = `Không thể tải tệp xuống (HTTP ${res.status})`;
    let errorCode: string | undefined;
    try {
      const payload = (await res.json()) as ApiEnvelope<unknown>;
      if (payload?.message) {
        errorMsg = payload.message;
      }
      errorCode = payload?.code;
    } catch {
      // Non-JSON error response
    }
    throw new ApiError(errorMsg, errorCode, res.status);
  }

  const blob = await res.blob();
  const disposition = res.headers.get("Content-Disposition") || "";
  let filename = fallbackFilename;
  const utf8Match = disposition.match(/filename\*=UTF-8''([^;]+)/i);
  const plainMatch = disposition.match(/filename="?([^";]+)"?/i);
  if (utf8Match?.[1]) {
    try {
      filename = decodeURIComponent(utf8Match[1].trim());
    } catch {
      filename = utf8Match[1].trim();
    }
  } else if (plainMatch?.[1]) {
    filename = plainMatch[1].trim();
  }

  const objectUrl = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(objectUrl);
}


