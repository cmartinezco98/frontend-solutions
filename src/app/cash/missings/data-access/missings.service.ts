import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CreateMissing } from '../interfaces/data-create-missing.interface';
import { Observable } from 'rxjs';
import { ResCreateMissing } from '../interfaces/data-res-create-missing.interface';
import { ResUploadMissingFile } from '../interfaces/data-res-upload-missing-file';
import { UploadMissingFileSupport } from '../interfaces/data-upload-missing-file.interface';
import { GetLiables } from '../interfaces/data-get-liables.interface';
import { Liable } from '../interfaces/liables/liable.interface';

@Injectable({
  providedIn: 'root'
})
export class MissingsSvc {
  constructor(private readonly http: HttpClient) { }

  public createMissing(data: CreateMissing): Observable<ResCreateMissing> {
    const resCreateMissing = this.http.post<ResCreateMissing>('http://localhost:1803/api-missings/missings/create-missing', data);
    return resCreateMissing;
  }

  public uploadMissingFileSupport({ missingID, support }: UploadMissingFileSupport): Observable<ResUploadMissingFile> {
    const dataForm = new FormData();
    dataForm.append('missingID', missingID);
    dataForm.append('support', support);
    const ResUploadFile = this.http.post<ResUploadMissingFile>('http://localhost:1803/api-missings/missings/upload-support', dataForm);
    return ResUploadFile;
  }

  public getPDFMissing(codeMissing: string): Observable<Blob> {
    const PrioritiesBlobPDF = this.http.get<Blob>(`http://localhost:1803/api-missings/missings/pdf-missing/${codeMissing}`, { responseType: 'blob' as 'json' });
    return PrioritiesBlobPDF;
  }


  public getLiables(data: GetLiables): Observable<Liable[]> {
    const liables = this.http.post<Liable[]>(`http://localhost:1803/api-missings/missings/liables`, data);
    return liables;
  }

  public getTraceability(): Observable<any[]> {
    const traceability = this.http.get<any[]>(`http://localhost:1803/api-missings/missings/traceabilities`);
    return traceability;
  }
  
}
