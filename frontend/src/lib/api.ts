import { ApplicationError } from "./error";

export type ResponseAPI<T> = {
  status: number
  message: string
  data: T
}

export async function fetcher<T>(url: string, init?: ResponseInit): Promise<ResponseAPI<T>> {
  try {
    const response = await fetch(`http://localhost:4000${url}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...init
    });

    if (!response.ok) {
      throw new ApplicationError("An unknown error occurred", response.status);
    }

    return response.json();
  } catch (error) {
    if (error instanceof ApplicationError) {
      throw new ApplicationError(error.message, error.status);
    }
    if (error instanceof Error) {
      throw new ApplicationError(error.message, 500);
    }
    throw new ApplicationError('An unknown error occurred', 500);
  }
}   