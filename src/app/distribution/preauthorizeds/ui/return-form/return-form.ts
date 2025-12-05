import { Component, effect, EventEmitter, input, model, Output, signal } from '@angular/core';
import { SharedInput } from '../../../../shared/ui/input/input';
import { SharedButton } from '../../../../shared/ui/button/button';
import { SharedCard } from '../../../../shared/ui/card/card';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-return-form',
  imports: [SharedInput,SharedButton,SharedCard,FormsModule],
  templateUrl: './return-form.html',
  styleUrl: './return-form.scss'
})
export class ReturnForm {
  public _input = model<string>('');
  public _buttonDisabled = input<boolean>(false);
  @Output() clickButtonValidate = new EventEmitter<void>();
  

  onClickButtonValidate(): void {
    this.clickButtonValidate.emit();
  }

}
