import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import {  HttpEventType } from '@angular/common/http';
import { MediaService } from '../app/media.service';

type MediaDoc = {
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
};

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  
   templateUrl: './media.component.html',
  styleUrls: ['./media.component.scss'],
})
export class MediaComponent implements OnInit {
  // DI via inject() works great with standalone components
  private fb = inject(FormBuilder);
  private media = inject(MediaService);

  form!: FormGroup;  // init in ngOnInit (avoids "used before init" error)
  uploading = false;
  progress = 0;
  previewUrl: string | null = null;

  items: MediaDoc[] = [];
  total = 0;
  page = 1;
  limit = 12;
  q = '';

  ngOnInit(): void {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      tags: [''],
      category: [''],
      file: [null, Validators.required],
    });
    this.fetch();
  }

  onFileChange(ev: Event) {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.form.patchValue({ file });
    this.form.updateValueAndValidity();

    if (file) {
      const reader = new FileReader();
      reader.onload = () => (this.previewUrl = reader.result as string);
      reader.readAsDataURL(file);
    } else {
      this.previewUrl = null;
    }
  }

  submit() {
    if (this.form.invalid) return;
    const { title, description, tags, category, file } = this.form.value as any;
    if (!file) return;

    this.uploading = true;
    this.progress = 0;

    this.media.uploadOne({
      file,
      title: String(title).trim(),
      description: description || undefined,
      tags: tags || undefined,
      category: category || undefined,
    }).subscribe({
      next: (evt:any) => {
        if (evt.type === HttpEventType.UploadProgress && evt.total) {
          this.progress = Math.round((evt.loaded * 100) / evt.total);
        } else if (evt.type === HttpEventType.Response) {
          this.uploading = false;
          this.progress = 100;
          this.form.reset();
          this.previewUrl = null;
          this.fetch();
        }
      },
      error: (err:any) => {
        this.uploading = false;
        alert(err?.error?.message || 'Upload failed');
      },
    });
  }

  fetch() {
  this.media.list(this.q, this.page, this.limit).subscribe({
    next: (res: any) => {
      console.log("ITEMS>>>>>>>>>", res);

      this.items = res.data.map((item: any) => {
        let url = item.file?.url;

        // agar url missing ho to relPath se banao
        if (!url && item.file?.relPath) {
          url = "http://localhost:3000" + item.file.relPath;
         
        }

        return {
          ...item,
          file: {
            ...item.file,
            url
          }
        };
      });

      this.total = res.total;
    },
    error: (e) => console.error(e),
  });
}


  del(id: string) {
    if (!confirm('Delete this image?')) return;
    this.media.remove(id).subscribe({
      next: () => this.fetch(),
      error: (e) => alert(e?.error?.message || 'Delete failed'),
    });
  }

  onSearch() {
    this.page = 1;
    this.fetch();
  }
}
