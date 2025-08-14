import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type Discipline = { label: string; value: string };
type Language = { label: string; value: string };

@Component({
  selector: 'app-exam-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './exam-card.component.html',
  styleUrls: ['./exam-card.component.css']
})
export class ExamCardComponent {
  @Input() title!: string;
  @Input() year!: number;
  @Input() disciplines: Discipline[] = [];
  @Input() languages: Language[] = [];
}
