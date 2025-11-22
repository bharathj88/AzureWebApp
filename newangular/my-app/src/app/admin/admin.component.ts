import { Component } from '@angular/core';
import { HttpClient, HttpClientModule, HttpErrorResponse } from '@angular/common/http';
import { MatFormFieldControl, MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
  standalone: true,
  imports: [MatFormFieldModule, HttpClientModule, ReactiveFormsModule,CommonModule
  ]
})
export class AdminComponent {
  selectedFile: File | null = null;
  uploadStatus: string = '';
  uploadForm: FormGroup;
  category:any=["Tamil", "Hindi", "English", "Telugu", "Kannada", "Malayalam", "Punjabi"];
  // TODO: Replace with your actual Azure Function endpoint URL
  private uploadUrl = 'http://localhost:7079/api/bulkupload';

  constructor(private http: HttpClient, private fb: FormBuilder) {
    this.uploadForm = this.fb.group({
      file: [null, Validators.required,Validators.length],
      // Add other form controls as needed
      category:[this.category, Validators.required] 
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0] || null;
    this.uploadForm.patchValue({ file: this.selectedFile });
    this.uploadForm.get('file')?.markAsTouched();
    this.uploadStatus = '';
  }

  validateform(name:string)
  {
       
      return this.uploadForm.controls[name].hasError('required');
      
    

  }
  validationmessage(name:string)
  {
     return "kindly select file";
  }
  onUpload() {
    console.log();
    if (!this.selectedFile || !this.uploadForm.valid) {
      this.uploadStatus = 'Please select a file.';
      return;
    }
    this.uploadStatus = 'Uploading...';
    const formData = new FormData();
    formData.append('file', this.selectedFile);
    console.log("selected file",this.selectedFile);
    this.http.post(this.uploadUrl, formData).subscribe({
      next: (obj) => {
        console.log(obj);
        this.uploadStatus = 'Upload successful!';
        this.selectedFile = null;
        this.uploadForm.reset();
      },
      error: (err: HttpErrorResponse) => {
        console.log(err);
        this.uploadStatus = 'Upload failed: ' + (err.error?.message || err.statusText);
      }
    });
  }
}
