import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './_components/navbar/navbar.component';
import { CommonModule } from '@angular/common';
import { ImagesJobComponent } from "./_components/job/images-job.component";

@Component({
  selector: 'app-root',
  imports: [NavbarComponent, ImagesJobComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'aula-kipper';
}
