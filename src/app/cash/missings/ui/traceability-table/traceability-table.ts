import { Component, signal, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MissingsSvc } from '../../data-access/missings.service';

@Component({
  selector: 'app-traceability-table',
  imports: [MatTableModule, MatPaginatorModule],
  templateUrl: './traceability-table.html',
  styles: `
  table {
  width: 100%;
}
  `
})
export class TraceabilityTable {

  _data = signal<tableTrace[]>([])
  displayedColumns: string[] = ['pk_missing', 'liable_name', 'missing_type', 'value', 'status'];
  dataSource = new MatTableDataSource<tableTrace>(this._data());


  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private missingSvc: MissingsSvc) {
    this.missingSvc.getTraceability().subscribe({
      next: (data) => {

        this._data.set(data.map((el) => {
          return {
            liable_name: el.liable.name,
            pk_missing: el.missing.pk_missing,
            created_at: el.created_at,
            missing_type: el.missingType.type,
            // route: el.missing.route,
            status: el.missing.status,
            value: el.missing.value
          }
        }))

        console.log(this._data());

        this.dataSource = new MatTableDataSource<tableTrace>(this._data());

      }
    })
  }

  ngAfterViewInit() {
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
  }
}

export interface tableTrace {
  pk_missing: string,
  liable_name: string,
  created_at: string,
  missing_type: string,
  route?: string,
  status: boolean,
  value: string
}



export interface Trace {
  comments: string
  created_at: string
  liable: { pk_liable: number, name: string, boss_pk: number }
  missing: {
    pk_missing: string, value: string, status: boolean, created_at: string, updated_at: string,
    route: {
      pk_route: number,
      route: string
    }
  }
  missingType: {
    pk_missing_type: number,
    type: string,
    key_abbreviation: string,
    level: string
  }
  pk_missing_traceability: number
}


export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
  { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
  { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
  { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
  { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
  { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
  { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
  { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
  { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
  { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
  { position: 11, name: 'Sodium', weight: 22.9897, symbol: 'Na' },
  { position: 12, name: 'Magnesium', weight: 24.305, symbol: 'Mg' },
  { position: 13, name: 'Aluminum', weight: 26.9815, symbol: 'Al' },
  { position: 14, name: 'Silicon', weight: 28.0855, symbol: 'Si' },
  { position: 15, name: 'Phosphorus', weight: 30.9738, symbol: 'P' },
  { position: 16, name: 'Sulfur', weight: 32.065, symbol: 'S' },
  { position: 17, name: 'Chlorine', weight: 35.453, symbol: 'Cl' },
  { position: 18, name: 'Argon', weight: 39.948, symbol: 'Ar' },
  { position: 19, name: 'Potassium', weight: 39.0983, symbol: 'K' },
  { position: 20, name: 'Calcium', weight: 40.078, symbol: 'Ca' },
];


