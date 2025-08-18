import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExamCardComponent } from '../../_components/exam-card/exam-card.component';
import { ExamService } from '../../services/exam-service.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ExamCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  private examService = inject(ExamService);

  state = this.examService.state;

  reload() {
    this.examService.loadExams();
  }
}
