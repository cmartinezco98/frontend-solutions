import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DataGetInvoice } from '../../../shared/interfaces/invoices/data-get-invoice.interface';
import { Client } from '../../../shared/interfaces/resources/client.interface';

@Injectable({
  providedIn: 'root'
})
export class InvoicesSvc {
  constructor(private readonly http: HttpClient) { }

  public getInvoicesByRoute(data:DataGetInvoice): Observable<Client[]> {
    const getInvoices = this.http.post<Client[]>('http://localhost:1803/api-missings/invoices/invoices-by-route',data);
    return getInvoices;
  }

}
