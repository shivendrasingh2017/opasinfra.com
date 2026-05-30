import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpRequest, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MediaDoc, MediaList } from '../app/media.types';

// const API_BASE = 'https://opasinfra.com/api_infra';
const API_BASE = 'http://localhost:3000';

@Injectable({ providedIn: 'root' })
export class MediaService {
  constructor(private http: HttpClient) { }

  uploadOne(payload: {
    file: File;
    title: string;
    description?: string;
    tags?: string;      // comma-separated
    category?: string;
  }): Observable<HttpEvent<any>> {
    const fd = new FormData();
    fd.append('image', payload.file);
    fd.append('title', payload.title);
    if (payload.description) fd.append('description', payload.description);
    if (payload.tags) fd.append('tags', payload.tags);
    if (payload.category) fd.append('category', payload.category);

    const req = new HttpRequest('POST', `${API_BASE}/api/media`, fd, {
      reportProgress: true,
      responseType: 'json'
    });
    return this.http.request(req);
  }

  list(q = '', page = 1, limit = 20): Observable<MediaList> {
    let params = new HttpParams().set('page', page).set('limit', limit);
    if (q) params = params.set('q', q);
    return this.http.get<MediaList>(`${API_BASE}/api/media`, { params });
  }

  get(id: string) {
    return this.http.get<MediaDoc>(`${API_BASE}/api/media/${id}`);
  }

  remove(id: string) {
    return this.http.delete<{ message: string; id: string }>(`${API_BASE}/api/media/${id}`);
  }
}
