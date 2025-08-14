import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ExamCardComponent } from '../../_components/exam-card/exam-card.component';

type Exam = {
  title: string;
  year: number;
  disciplines: { label: string; value: string }[];
  languages: { label: string; value: string }[];
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ExamCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  private http = inject(HttpClient);
  exams: Exam[] = [];
  carregando = true;
  erro: string | null = null;

  constructor() {
    this.http.get<Exam[]>('/api/v1/exams').subscribe({
      next: (dados) => {
        this.exams = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Não foi possível carregar as provas.';
        this.carregando = false;
      }
    });
  }
}
