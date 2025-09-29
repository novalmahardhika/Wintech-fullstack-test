import { ResponseAPI } from "@/types/api-type";
import { ApplicationError } from "./error";


export async function fetcher<T>(url: string, init?: ResponseInit): Promise<ResponseAPI<T>> {
  try {
    const response = await fetch(`http://localhost:4000${url}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...init
    });

    const data: ResponseAPI<T> = await response.json()

    if (!response.ok) {
      throw new ApplicationError(data.message, response.status);
    }

    return data;
  } catch (error) {
    if (error instanceof ApplicationError) {
      throw error
    }
    if (error instanceof Error) {
      throw new ApplicationError(error.message, 500);
    }
    throw new ApplicationError('An unknown error occurred', 500);
  }
}   