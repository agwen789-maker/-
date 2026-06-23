import axios from "axios";
import type { Style, ConvertResponse } from "./types";

// In development, Vite proxy forwards /api to backend
const API_BASE = "/api";

export async function fetchStyles(): Promise<Style[]> {
  const { data } = await axios.get<Style[]>(`${API_BASE}/styles`);
  return data;
}

export async function convertImage(
  file: File,
  styleId: string
): Promise<ConvertResponse> {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("style", styleId);

  const { data } = await axios.post<ConvertResponse>(
    `${API_BASE}/convert`,
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 120000,
    }
  );
  return data;
}
