const configuredApiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

export const API_BASE_URL = (
  configuredApiUrl || "http://localhost:8000"
).replace(/\/+$/, "");

type ApiErrorResponse = {
  detail?: string | { msg?: string }[];
  message?: string;
};

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers,
      signal: controller.signal,
    });
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error(
        `The API at ${API_BASE_URL} did not respond within 15 seconds.`
      );
    }

    if (error instanceof Error) {
      throw new Error(
        `Could not connect to the API at ${API_BASE_URL}: ${error.message}`
      );
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }

  const responseText = await response.text();
  let data: unknown;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error(
        `The API returned an invalid response (HTTP ${response.status}).`
      );
    }
  }

  if (!response.ok) {
    const errorData = data as ApiErrorResponse | undefined;
    const detail = errorData?.detail;
    const message = Array.isArray(detail)
      ? detail.map((item) => item.msg).filter(Boolean).join(", ")
      : detail || errorData?.message;

    throw new Error(
      message || `The API request failed (HTTP ${response.status}).`
    );
  }

  if (data === undefined) {
    throw new Error("The API returned an empty response.");
  }

  return data as T;
}
