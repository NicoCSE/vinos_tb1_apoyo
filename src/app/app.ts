import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterContentComponent } from './shared/presentation/components/footer-content/footer-content';
import {Layout} from './shared/presentation/components/layout/layout';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FooterContentComponent, Layout],
  template:
    `<router-outlet></router-outlet>
    <app-footer-content></app-footer-content>
    <app-layout></app-layout>`
})
export class AppComponent {}
