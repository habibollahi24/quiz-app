import { Component, inject } from '@angular/core';
import { QuizStore } from '../../../store/quiz-store';

@Component({
  selector: 'app-done',
  imports: [],
  templateUrl: './done.component.html',
  styleUrl: './done.component.css',
})
export class DoneComponent {
  readonly quizStore = inject(QuizStore);
}
