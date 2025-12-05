import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [
    RouterModule,
    MatSidenavModule,
    MatListModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatExpansionModule
  ],
  template: `
<mat-sidenav-container class="sidenav-container">
  <mat-sidenav #drawer mode="side" opened>
    <mat-toolbar>Calle 80</mat-toolbar>
    <mat-nav-list class="nav-list">


      <mat-expansion-panel [expanded]="panel() === 'caja'" (opened)="setPanel('caja')" hideToggle>
        <mat-expansion-panel-header>
          <mat-panel-title>
            <div class="nav-icon">
              <mat-icon>attach_money</mat-icon>
              Caja
            </div>
          </mat-panel-title>
        </mat-expansion-panel-header>
        <a mat-list-item routerLink="/caja/gestion" routerLinkActive="active">
          <div class="nav-icon">
            <mat-icon>fact_check</mat-icon>Gestion
          </div>
        </a>

        <a mat-list-item routerLink="/caja/trazabilidad" routerLinkActive="active">
          <div class="nav-icon">
            <mat-icon>route</mat-icon>
            Trazabilidad
          </div>
        </a>
      </mat-expansion-panel>


      <mat-expansion-panel [expanded]="panel() === 'distribucion'" (opened)="setPanel('distribucion')" hideToggle >
        <mat-expansion-panel-header>
          <mat-panel-title>
            <div class="nav-icon">
              <mat-icon>local_shipping</mat-icon>
              Distribucion

            </div>
          </mat-panel-title>
        </mat-expansion-panel-header>
        <a mat-list-item routerLink="/distribucion/retornar-preautorizado" routerLinkActive="active">
          <div class="nav-icon">
            <mat-icon>conveyor_belt</mat-icon>
            Pre-autorizados
          </div>
        </a>
      </mat-expansion-panel>


    </mat-nav-list>
  </mat-sidenav>

  <mat-sidenav-content>
    <mat-toolbar color="primary">
      <button mat-icon-button (click)="drawer.toggle()">
        <mat-icon>menu</mat-icon>
      </button>
      <span></span>
    </mat-toolbar>

    <div class="content">
      <router-outlet></router-outlet>
    </div>
  </mat-sidenav-content>
</mat-sidenav-container>
`,
  styles: [`
@use '@angular/material' as mat;

// Overrides específicos para sidenav
:host {
@include mat.sidenav-overrides((
container-background-color: #189ad6,
container-width:300px,
container-shape:0px));

@include mat.list-overrides((
active-indicator-shape: 0px,
list-item-label-text-color: #fff,
list-item-hover-label-text-color: #fff));

@include mat.expansion-overrides((
container-background-color: #189ad6,
container-shape:0px,
header-text-color: #fff,));

}


mat-toolbar {
box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}

.nav-icon{
display:flex;
align-items:center;
gap:8px;
}

.sidenav-container {
height: 100vh;
}

.content {
padding: 20px;
}

a{
margin: 5px 0;
}

mat-expansion-panel{
}

.active {
font-weight: bold;
color: #1976d2;
}
`]
})
export class Layout {
  readonly panel = signal('');

  public setPanel(panelName: string) {
    this.panel.set(panelName);
  }
}