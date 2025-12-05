import { CommonModule } from '@angular/common';
import { Component, inject, model, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { MatIcon } from "@angular/material/icon";
import { MatInputModule } from '@angular/material/input';
import { DialogDataUploadFile } from '../../interfaces/dialog/dialog-data-file-upload.interface';


@Component({
  selector: 'app-form-upload-file',
  imports: [CommonModule, MatInputModule, ReactiveFormsModule, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MatButtonModule, MatFormField, MatLabel, MatIcon],
  template: `
  <div>

<h2 mat-dialog-title>{{data.title}}</h2>
<mat-dialog-content>
  
<form [formGroup]="formField" (ngSubmit)="onSubmit()" class="form-field">
  <mat-form-field appearance="outline" class="input-file">
    <mat-label>Subir archivo</mat-label>
    <input matInput [value]="selectedFileName" placeholder="Selecciona un archivo" readonly />
    <button mat-icon-button matSuffix color="primary" (click)="fileInput.click()" type="button">
      <mat-icon>upload_file</mat-icon>
    </button>
    <input type="file" #fileInput hidden (change)="onFileSelected($event)" />
  </mat-form-field>

  <button mat-flat-button color="primary" type="submit" [disabled]="!formField.get('file')?.value">
    Subir
  </button>
</form>
</mat-dialog-content>
<mat-dialog-actions>
  <button matButton mat-dialog-close>Cerrar</button>
</mat-dialog-actions>

</div>
`,
  styles: `
    .form-field{
      display:flex;
      align-items:center;
      gap:10px;
      justify-content:center;
    }
    .input-file{
      margin-top:20px
    }
  `,
  standalone: true
})
export class FormUploadFile {

  readonly data = inject<DialogDataUploadFile>(MAT_DIALOG_DATA)
  readonly _file = signal<File | null>(null);
  readonly dialogRef = inject(MatDialogRef<FormUploadFile>);

  private fb = inject(FormBuilder);
  formField = this.fb.group({
    file: new FormControl<File | null>(null),
  });

  constructor() {
  }

  selectedFileName = '';

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      console.log(file)
      this._file.set(file);
      this.selectedFileName= file.name;
      this.formField.controls['file'].patchValue(file);
    }
  }
  
  onSubmit() {
    this.dialogRef.close(this._file());
  }
} 
