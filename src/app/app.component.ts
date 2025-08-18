import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './_components/navbar/navbar.component';
import { FormComponent } from './_components/form/form.component';
@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    FormComponent,
    RouterOutlet,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Framework-Enem';
}
