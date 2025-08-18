import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export type Exam = {
  title: string;
  year: number;
  disciplines: { label: string; value: string }[];
  languages: { label: string; value: string }[];
};

type ExamState = {
  data: Exam[];
  loading: boolean;
  error: string | null;
};

@Injectable({ providedIn: 'root' })
export class ExamService {
  private http = inject(HttpClient);

  state = signal<ExamState>({
    data: [],
    loading: true,
    error: null
  });

  constructor() {
    this.loadExams();
  }

  loadExams() {
    this.state.set({ data: [], loading: true, error: null });

    this.http.get<Exam[]>('/api/v1/exams').subscribe({
      next: (dados) => {
        this.state.set({ data: dados, loading: false, error: null });
      },
      error: () => {
        this.state.set({ data: [], loading: false, error: 'Não foi possível carregar as provas.' });
      },
    });
  }
}
