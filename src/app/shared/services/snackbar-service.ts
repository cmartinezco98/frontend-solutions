import { validateHorizontalPosition, validateVerticalPosition } from '@angular/cdk/overlay';
import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  private readonly _snackBarSvc = inject(MatSnackBar);

  showSnackBar(message: string, verticalPosition: 'top' | 'bottom' = 'top', horizontalPosition: 'start' | 'center' | 'end' | 'left' | 'right' = 'center', action: string = 'ok', duration: number = 5000): void {
    this._snackBarSvc.open(message, action, {
      duration: duration,
      verticalPosition,
      horizontalPosition,
    });
  }
}
