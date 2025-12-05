import { Component } from '@angular/core';
import { NgxUiLoaderModule } from 'ngx-ui-loader';

@Component({
  selector: 'app-loader',
  imports: [NgxUiLoaderModule],
  templateUrl: './loader.html',
  styleUrl: './loader.scss',
  standalone:true
})
export class Loader {

}
