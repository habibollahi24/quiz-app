import { Component, inject } from '@angular/core';
import { QuizStore } from '../../../store/quiz-store';

@Component({
  selector: 'app-navigation-buttons',
  imports: [],
  templateUrl: './navigation-buttons.component.html',
  styleUrl: './navigation-buttons.component.css',
})
export class NavigationButtonsComponent {
  readonly quizStore = inject(QuizStore);
}
