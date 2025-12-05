import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { ManagementMissingBaseForm } from '../../ui/management-base-form/management-missing-base-form';
import { MatDividerModule } from '@angular/material/divider';
import { ManagementMissingDetailForm } from '../../ui/management-detail-form/management-missing-detail-form/management-missing-detail-form';
import { ResourcesService } from '../../../../shared/data-access/resources.service';
import { Route } from '../../../../shared/interfaces/resources/route.interface';
import { MissingType } from '../../../../shared/interfaces/resources/missing-type.interface';
import { InvoicesSvc } from '../../data-access/invoices.service';
import { DataSelectedFormBase } from '../../interfaces/data-selected-form-base.interface';
import { Invoice } from '../../../../shared/interfaces/invoices/invoice.interface';
import { MissingsSvc } from '../../data-access/missings.service';
import { CreateMissing } from '../../interfaces/data-create-missing.interface';
import { MatDialog } from '@angular/material/dialog';
import { FormUploadFile } from '../../../../shared/ui/form-upload-file/form-upload-file';
import { MatButton } from '@angular/material/button';
import { map, Observable, switchMap } from 'rxjs';
import { GetInvoiceByClient } from '../../../../shared/interfaces/invoices/res-get-invoice-by-client.interface';
import { Client } from '../../../../shared/interfaces/resources/client.interface';
import { convertToObject } from 'typescript';
import { ConstantPool } from '@angular/compiler';
import { Liable } from '../../interfaces/liables/liable.interface';
@Component({
  selector: 'app-missings-management',
  standalone: true,
  imports: [ManagementMissingBaseForm, MatDividerModule, ManagementMissingDetailForm],
  templateUrl: './missings-management.html',
  styles: `
  mat-divider{
    padding:0 50%;
  }`
})

export class MissingsManagement {

  //SIGNALS
  public routes = signal<Route[]>([]);
  public missingTypes = signal<MissingType[]>([]);
  public _selectedMissingType = signal<MissingType>({ key_abbreviation: '', pk_missing_type: 0, type: '' });
  public _invoiceClients = signal<Client[]>([]);
  public _clientOptions = signal<{ option: string, id: string }[]>([]);
  public _selectedClientInvoices = signal<Invoice[]>([]);
  public _activeClientSelect = signal<boolean>(true);
  public _activeMissingForm = signal<boolean>(true);
  public _selectedRoute = signal<Route>({ pk_route: 0, route: '' });
  public _liableOptions = signal<{ option: string, id: number }[]>([]);

  private selectedCodeClient: string = '';

  //DIALOG
  readonly dialog = inject(MatDialog);

  constructor(private resourcesSvc: ResourcesService, private invoicesSvc: InvoicesSvc, private missingsSvc: MissingsSvc) {

    resourcesSvc.getAllRoutes().subscribe({
      next: (dataRoutes) => {
        this.routes.set(dataRoutes);
      },
      error: (err) => {
        console.log(err);
      }
    });

    resourcesSvc.getAllMissingTypes().subscribe({
      next: (dataMissingTypes) => {
        this.missingTypes.set(dataMissingTypes);
      },
      error: (err) => {
        console.log(err);
      }
    });

  }

  public getInvoices({ invoiceType, missingType, route }: DataSelectedFormBase) {
    this._selectedRoute.set(route);
    this._selectedMissingType.set(missingType);
    console.log(missingType);
    this.invoicesSvc.getInvoicesByRoute({ fk_route: route.pk_route, type: invoiceType }).subscribe(
      {
        next: (dataInvoices) => {
          this._invoiceClients.set(dataInvoices);
          this._clientOptions.set(dataInvoices.map(({ name, pk_client }) => { return { id: pk_client, option: `${pk_client} - ${name}` } }));
          this._activeClientSelect.set(false);
          this.setSelectedClient(null);
        },
        error: (err) => {
          console.log(err);
        }
      }
    )

    this.missingsSvc.getLiables({ pk_missing_type: missingType.pk_missing_type }).subscribe({
      next: (dataLiables) => {
        console.log(dataLiables);
        this._liableOptions.set(dataLiables.map(({ name, position, pk_liable }) => { return { id: pk_liable, option: `${name} (${position.name_position})` } }));
      },
      error: (err) => {
        console.log(err);
      }
    });
  }


  public setSelectedClient(selected: { option: string, id: string } | null) {
    if (!selected) {
      this._selectedClientInvoices.set([])
      this._activeMissingForm.set(true);
    } else {
      const foundClient = this._invoiceClients().find(client => client.pk_client === selected!.id);
      this.selectedCodeClient = selected.id;
      this._selectedClientInvoices.set(foundClient?.invoices || []);
      this._activeMissingForm.set(false);
    }
  }


  public async createMissing(data: CreateMissing) {

    const dataCreateMissing: CreateMissing = {
      ...data,
      route: this._selectedRoute(),
      fk_missing_type: this._selectedMissingType().pk_missing_type,
      missing_type: this._selectedMissingType().key_abbreviation,
      fk_client: this.selectedCodeClient,
    }

    console.log(dataCreateMissing);
    const dataFileUploaded: Observable<any> = await this.openFormDialog();
    let codeMissing = ''

    dataFileUploaded.pipe(switchMap(file => this.missingsSvc.createMissing(dataCreateMissing)
      .pipe(switchMap(({ missing }) => { codeMissing = missing.pk_missing; return this.missingsSvc.uploadMissingFileSupport({ missingID: missing.pk_missing, support: file }) }))
      .pipe(switchMap(() => this.missingsSvc.getPDFMissing(codeMissing)))))
      .subscribe({
        next: (BlobPDF: Blob) => {
          const url = window.URL.createObjectURL(BlobPDF);
          window.open(url, '_blank');
        },
        error: (err) => {
          console.log(err);
        }
      })
  }

  public async openFormDialog(): Promise<Observable<any>> {
    const dialogRef = this.dialog.open(FormUploadFile, {
      width: '400px',
      disableClose: true,
      autoFocus: true,
      restoreFocus: true,
      data: { title: "Soporte faltante" }
    });
    return await dialogRef.afterClosed();
  }

}
