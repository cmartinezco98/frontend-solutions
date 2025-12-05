import { Component, effect, inject, signal } from '@angular/core';
import { ReturnForm } from '../../ui/return-form/return-form';
import { SnackBarService } from '../../../../shared/services/snackbar-service';
import { Preauthorizeds } from '../../data-access/preauthorizeds.service';

@Component({
  selector: 'app-preauthorized-return',
  imports: [ReturnForm],
  template: `
  <app-return-form [(_input)]="_inputCodeRemission" (clickButtonValidate)="onClickValidateButton()"></app-return-form>
  `,
  styles: ''
})
export class PreauthorizedReturn {
  public _inputCodeRemission = signal<string>('');
  public _buttonDisabled = signal<boolean>(true);
  private snackBarSvc = inject(SnackBarService);
  private preauthorizedsSvc = inject(Preauthorizeds);

  constructor() {
    // effect(()=>{
    //   this._inputCodeRemission().length === 9 ? this._buttonDisabled.set(false) : this._buttonDisabled.set(true);
    // });
  }

  public  onClickValidateButton(): void {
    this.validateReturnCode(this._inputCodeRemission());
  }

  private validateReturnCode(returnCode: string): void {
    this.preauthorizedsSvc.validateReturnPreath(returnCode).subscribe({
      next: (response) => {
        if (response.status) {
          this.showMessageSnackBar(`${response.message} - ${this._inputCodeRemission()}` );
          this._inputCodeRemission.set('');
        } else {
          this.showMessageSnackBar(response.message);
        }
      }
    });
  }

  private showMessageSnackBar(text: string): void {
    this.snackBarSvc.showSnackBar(text, 'top', 'center', 'Aceptar', 10000);
    // 
  }

}
