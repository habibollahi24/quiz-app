import {
  signalStore,
  withState,
  withMethods,
  patchState,
  withComputed,
  withHooks,
  getState,
} from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { delay, map, tap } from 'rxjs/operators';
import {
  questionList,
  type Question,
} from '../features/quiz/question/question-list';
import { computed, effect } from '@angular/core';

interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  answerSheet: Record<number, number>; // questionIndex -> answerIndex
  status: 'idle' | 'grading' | 'completed';
  score: number | null;
}

export const QuizStore = signalStore(
  { providedIn: 'root' },
  withState<QuizState>({
    questions: questionList,
    currentQuestionIndex: 0,
    answerSheet: {}, //users input { 0: 2, 1: 1 }
    status: 'idle',
    score: null,
  }),
  withComputed((store) => {
    const currentQuestion = computed(
      () => store.questions()[store.currentQuestionIndex()],
    );

    const currentAnswer = computed(
      () => store.answerSheet()[store.currentQuestionIndex()],
    );

    const scoreNumber = computed(() => {
      let score = 0;
      const questions = store.questions();
      const answerSheet = store.answerSheet();

      questions.forEach((q, index) => {
        if (answerSheet[index] === q.correctFourOptionsIndex) {
          score++;
        }
      });

      return score;
    });

    const scorePercent = computed(() =>
      ((scoreNumber() / store.questions().length) * 100).toFixed(),
    );

    const isCompletedQuiz = computed(
      () => store.currentQuestionIndex() === store.questions().length - 1,
    );

    return {
      currentQuestion,
      currentAnswer,
      scoreNumber,
      scorePercent,
      isCompletedQuiz,
    };
  }),
  withMethods((store) => ({
    addToAnswerSheet: (answerIndex: number) => {
      patchState(store, {
        answerSheet: {
          ...store.answerSheet(),
          [store.currentQuestionIndex()]: answerIndex,
        },
      });
    },
    nextQuestion: () => {
      patchState(store, {
        currentQuestionIndex: store.currentQuestionIndex() + 1,
      });
    },
    prevQuestion: () => {
      if (store.currentQuestionIndex() > 0) {
        patchState(store, {
          currentQuestionIndex: store.currentQuestionIndex() - 1,
        });
      }
    },
    resetQuiz: () => {
      patchState(store, {
        currentQuestionIndex: 0,
        answerSheet: {},
        status: 'idle',
        score: null,
      });
    },
    gradeQuiz: rxMethod<void>((trigger$) => {
      return trigger$.pipe(
        tap(() => patchState(store, { status: 'grading' })),
        delay(3000),
        map(() => store.scoreNumber()),
        tap(() => patchState(store, { status: 'completed' })),
      );
    }),
  })),
  withHooks((store) => ({
    onInit() {
      const initialLocalState = localStorage.getItem('quiz');
      if (initialLocalState) {
        patchState(store, JSON.parse(initialLocalState));
      }

      effect(() => {
        const state = getState(store);
        localStorage.setItem('quiz', JSON.stringify(state));
      });
    },
  })),
);
