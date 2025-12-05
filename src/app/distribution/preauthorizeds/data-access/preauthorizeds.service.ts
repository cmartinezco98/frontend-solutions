import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Preauthorizeds {
  private readonly http = inject(HttpClient);

  validateReturnPreath(returnCode: string): Observable<{
    message: string
    status: boolean
  }> {
    return this.http.get<{
      message: string
      status: boolean
    }>(`http://172.20.10.7:1804/api-distribution/remissions/validate-return-code/${returnCode}`);
  }
}
  