import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-shared-button',
  imports: [MatButtonModule],
  templateUrl: './button.html',
  styleUrl: './button.scss'
})
export class SharedButton {

  @Input() label: string = '';                    // Texto del botón
  @Input() color: 'primary' | 'accent' | 'warn' | undefined = 'primary';
  @Input() type: 'button' | 'submit' = 'button';  // Tipo de botón (para formularios)
  @Input() disabled: boolean = false;             // Deshabilitar opción
  @Input() icon?: string;                         // Ícono opcional (Material Icons)
  @Input() iconPosition: 'left' | 'right' = 'left'; // Posición del ícono
  
  @Output() clicked = new EventEmitter<void>();   // Evento click

  onClick() {
    this.clicked.emit();
  }
}
