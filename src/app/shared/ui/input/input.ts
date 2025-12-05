import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-shared-input',
  imports: [MatFormFieldModule, MatInputModule],
  providers: [ [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SharedInput),
      multi: true
    }
  ]],

  template: `
  <mat-form-field appearance="outline" class="w-full">
  <mat-label>{{ label }}</mat-label>
  <input
    matInput
    [type]="type"
    [placeholder]="placeholder"
    [value]="value"
    (input)="updateValue($event)"
    (blur)="onTouched()"
  >
</mat-form-field>
`,
  styleUrls: ['./input.scss']
})
export class SharedInput implements ControlValueAccessor {

  @Input() label = '';
  @Input() type = 'text';
  @Input() placeholder = '';

  value: any = '';

  // Métodos del ControlValueAccessor
  onChange = (value: any) => {};
  onTouched = () => {};

  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  updateValue(event: any) {
    this.value = event.target.value;
    this.onChange(this.value);
    this.onTouched();
  }

}
