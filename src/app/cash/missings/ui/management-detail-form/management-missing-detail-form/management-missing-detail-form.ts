import { CommonModule } from '@angular/common';
import { Component, computed, effect, EventEmitter, input, Output, Signal } from
  '@angular/core';
import { AbstractControl, FormControl, FormGroup, FormGroupDirective, FormsModule, NgForm, ReactiveFormsModule, ValidationErrors, Validators } from
  '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { NgSelectComponent } from '@ng-select/ng-select';
import { Invoice } from '../../../../../shared/interfaces/invoices/invoice.interface';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { CreateMissing } from '../../../interfaces/data-create-missing.interface';
import { Client } from '../../../../../shared/interfaces/resources/client.interface';
import { GetInvoiceByClient } from '../../../../../shared/interfaces/invoices/res-get-invoice-by-client.interface';
import { Liable } from '../../../interfaces/liables/liable.interface';
// import { ErrorStateMatcher } from '@angular/material/core';

// /** Error when invalid control is dirty, touched, or submitted. */
// export class MyErrorStateMatcher implements ErrorStateMatcher {
//   isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
//     const isSubmitted = form && form.submitted;
//     return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
//   }
// }

// export function missingValidateValue(group: AbstractControl): ValidationErrors | null {
//   const missingValue = group.get('missingValue')?.value || '0';;
//   const invoiceValue = group.get('invoiceValue')?.value || '0';

//   if (missingValue && invoiceValue && Number(missingValue) > Number(invoiceValue)) {
//     console.log("missingValuefunction");
//     return { 'validateMissingValue': true };
//   }
//   return null;
// }

@Component({
  selector: 'app-management-missing-detail-form',
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, NgSelectComponent,
    ReactiveFormsModule, MatButtonModule],
  standalone: true,
  template: `

<ng-select appearance="outline" [items]="_clientsOptions()" [(ngModel)]="selectedClient" (change)="handleChange()"
  bindLabel="option" placeholder="Cliente" [searchable]="true" [clearable]="true"
  [disabled]="_clientSelectDisabled()">
</ng-select>

<form class="form-missing-detail" (ngSubmit)="onSubmit()" [formGroup]="missingFormDetail">
  
    <ng-select appearance="outline" [items]="_dataOfSelectedInvoiceFromInput()" bindLabel="pk_invoice" placeholder="Facturas" 
    [multiple]="true" [closeOnSelect]="false"
    [searchable]="true"
      [clearable]="true"
      formControlName="invoices">
    </ng-select>

  <ng-select appearance="outline" [items]="_liableOptions()" bindLabel="option" placeholder="Responsable" [searchable]="true"
    [clearable]="true" formControlName="liable">
  </ng-select>

  <mat-form-field>
    <mat-label>Valor Factura</mat-label>
    <span matTextPrefix>$&nbsp;</span>
    <input matInput type="text"
      class="example-right-align" placeholder="0"
      formControlName="invoiceValue" />
  </mat-form-field>

  <mat-form-field appearance="outline">
    <mat-label>Valor Faltante</mat-label>
    <span matTextPrefix>$&nbsp;</span>
    <input matInput type="number" class="example-right-align" placeholder="0" formControlName="missingValue" validateMissingValue />
       <mat-error>Ingrese un valor de faltante menor al de la factura</mat-error>
  </mat-form-field>

  <mat-form-field appearance="outline">
    <mat-label>Comentarios</mat-label>
    <textarea matInput style="resize: none;" formControlName="comments"></textarea>
  </mat-form-field> 
  <button type="submit" [disabled]="missingFormDetail.invalid" matButton="filled">Ingresar faltante</button>
</form>
`,
  styles: `
.mat-mdc-form-field,.ng-select {
width: 100%; /* Que todos ocupen el ancho completo */
}

.mat-mdc-radio-button ~ .mat-mdc-radio-button {
margin-left: 16px;
}

.form-missing-detail{
display:flex;
align-items:center;
flex-direction:column;
min-width:500px;
gap:5px;
}
`
})
export class ManagementMissingDetailForm {

  //Forms
  missingFormDetail!: FormGroup;

  // Inputs, Outputs and Signals
  _clientsOptions = input.required<{ id: string, option: string }[]>();
  _dataOfSelectedInvoiceFromInput = input.required<any[]>();
  _clientSelectDisabled = input<boolean>(true);
  _formMissingDetailDisabled = input<boolean>(false);
  _liableOptions = input<{ id: number, option: string }[]>([]);

  @Output() dataSelectedInvoice = new EventEmitter<any>();
  @Output() dataCreateMissing = new EventEmitter<CreateMissing>();

  // Enviroments
  selectedClient: { id: string, option: string } | null = null;

  constructor() {
    effect(() => {
      if (this._clientsOptions()) this.selectedClient = null;
    }
    );

    effect(() => {
      if (!this._formMissingDetailDisabled()) {
        // this.missingFormDetail.enable()
        this.missingFormDetail.controls['invoices'].enable();
      }
      else {
        // this.missingFormDetail.disable()
        this.missingFormDetail.reset();
      }
    })

    effect(() => {
      if (this._dataOfSelectedInvoiceFromInput()) {
        const invoiceValue = this.missingFormDetail.controls['invoiceValue'];
        this.missingFormDetail.reset();
        invoiceValue.disable();
      }
    })
  }

  ngOnInit() {
    //Init Form
    this.missingFormDetail = new FormGroup({
      liable: new FormControl({ value: null, disabled: false }, [Validators.required]),
      invoices: new FormControl({ value: null, disabled: true }),
      invoiceValue: new FormControl({ value: '0', disabled: false }),
      missingValue: new FormControl({ value: '0', disabled: false }, [Validators.required]),
      comments: new FormControl({ value: '', disabled: false }),
    });

    this.missingFormDetail.controls['invoices'].valueChanges.subscribe({
      next: (value) => {
        if (!value) return
        const totalValueInvoicesSelected = value.reduce(
          (acumulador: any, elemento: any) => {
            return acumulador + Number(elemento.value);
          }, 0)
        this.missingFormDetail.controls['invoiceValue'].patchValue(totalValueInvoicesSelected);
        this.missingFormDetail.controls['missingValue'].patchValue(totalValueInvoicesSelected);
      }
    });

  }


  public handleChange() {
    if (this.selectedClient) {
      this.dataSelectedInvoice.emit(this.selectedClient);
    }
  }

  onSubmit() {
    console.log(this.missingFormDetail.value);

    if (this.missingFormDetail.invalid) return;
    const { liable, missingValue, comments, invoices } = this.missingFormDetail.value;

    this.dataCreateMissing.emit({
      value: `${missingValue}`,
      invoices,
      comments: !comments ? '' : comments,
      fk_liable: liable.id,
    });
  }

}