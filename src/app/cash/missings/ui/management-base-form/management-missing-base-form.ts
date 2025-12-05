import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { NgSelectComponent } from '@ng-select/ng-select';
import { Route } from '../../../../shared/interfaces/resources/route.interface';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MissingType } from '../../../../shared/interfaces/resources/missing-type.interface';
import { MatRadioModule } from '@angular/material/radio';
import { Invoice } from '../../../../shared/interfaces/invoices/invoice.interface';

@Component({
  selector: 'app-management-missing-base-form',
  imports: [CommonModule, MatRadioModule, MatFormFieldModule, MatSelectModule, NgSelectComponent, FormsModule],
  standalone: true,
  template: `
  <div class="management-missing-base-form">

    <ng-select  class="item" appearance="outline" [items]="routesOptions" bindLabel="route"
      bindLabel="route" 
      [items]="routesOptions" 
      (change)="handleChange()"
      [(ngModel)]="selectedRoute"
      placeholder="Ruta"
      [searchable]="true" 
      [clearable]="true">
    </ng-select>


    <ng-select class="item" appearance="outline"
    bindLabel="type"
     [items]="missingTypesOptions" 
     (change)="handleChange()"
    [(ngModel)]="selectedMissingType"
     placeholder="Tipo de faltante"
    [searchable]="true" 
    [clearable]="true">
    </ng-select>  


    <mat-radio-group class="item" [(ngModel)]="selectedInvoiceType"
    (change)="handleChange()">
      <mat-radio-button value="Credito">Credito</mat-radio-button>
      <mat-radio-button value="Contado">Contado</mat-radio-button>
    </mat-radio-group>

  </div>

  `,
  styles: `
   .management-missing-base-form{
    display:flex;
    flex-wrap:wrap;
    gap:10px;
    justify-content:center;
    padding:10px 0;
   }

   .item{
    text-align:center;
     flex: 0 0 calc(50% - 0.5rem);
   }

   ng-select {
    width:300px;
    padding:0px;
   }
`,
})

export class ManagementMissingBaseForm {

  @Input({ required: true }) routesOptions: Route[] = [];
  @Input({ required: true }) missingTypesOptions: MissingType[] = [];
  @Output() dataSelectedInvoice = new EventEmitter<any>();
  
  selectedRoute: Route | null = null;
  selectedMissingType: MissingType | null = null;
  selectedInvoiceType: string | null = null;

  constructor() {
  }

  public handleChange() {
    if (this.selectedInvoiceType && this.selectedMissingType && this.selectedRoute) {

      this.dataSelectedInvoice.emit({
        route: this.selectedRoute,
        missingType: this.selectedMissingType,
        invoiceType: this.selectedInvoiceType
      })
    }
  }

}
