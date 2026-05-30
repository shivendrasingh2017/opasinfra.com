export interface MediaDoc {
  _id: string;
  title: string;
  description?: string;
  tags?: string[];
  category?: string;
  file: {
    url: string;
    relPath: string;
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    width?: number;
    height?: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface MediaList {
  total: number;
  page: number;
  limit: number;
  data: MediaDoc[];
}
