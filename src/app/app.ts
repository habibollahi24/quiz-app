import { Component, signal } from '@angular/core';
import { QuizComponent } from './features/quiz/quiz.component';

@Component({
  selector: 'app-root',
  imports: [QuizComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('quiz-app');
}
