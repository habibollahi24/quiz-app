import { Component, inject } from '@angular/core';
import { QuizStore } from '../../../store/quiz-store';
import { NavigationButtonsComponent } from '../navigation-buttons/navigation-buttons.component';

@Component({
  selector: 'app-question',
  imports: [NavigationButtonsComponent],
  templateUrl: './question.component.html',
  styleUrl: './question.component.css',
})
export class QuestionComponent {
  readonly quizStore = inject(QuizStore);
}
