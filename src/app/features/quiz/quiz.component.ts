import { Component, inject } from '@angular/core';
import { QuizStore } from '../../store/quiz-store';
import { QuestionComponent } from './question/question.component';
import { GradingComponent } from './grading/grading.component';
import { DoneComponent } from './done/done.component';

@Component({
  selector: 'app-quiz',
  imports: [QuestionComponent, GradingComponent, DoneComponent],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css',
})
export class QuizComponent {
  readonly quizStore = inject(QuizStore);
}
