export interface Style {
  id: string;
  name: string;
  description: string;
}

export interface ConvertResponse {
  image: string;
  style: string;
  note?: string;
}

export interface ConvertError {
  error: string;
  detail?: string;
}
