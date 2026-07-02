export interface Question {
  id: number;
  caption: string;
  fourOptions: string[];
  correctFourOptionsIndex: number;
}

export const questionList = [
  {
    id: 1,
    caption: 'What color is the sky on a clear day?',
    fourOptions: ['Blue', 'Green', 'Red', 'Yellow'],
    correctFourOptionsIndex: 0,
  },
  {
    id: 2,
    caption: 'How many days are there in a week?',
    fourOptions: ['5', '6', '7', '8'],
    correctFourOptionsIndex: 2,
  },
  {
    id: 3,
    caption: "Which animal says 'meow'?",
    fourOptions: ['Dog', 'Cat', 'Cow', 'Bird'],
    correctFourOptionsIndex: 1,
  },
  {
    id: 4,
    caption: 'What is 2 + 3?',
    fourOptions: ['4', '5', '6', '7'],
    correctFourOptionsIndex: 1,
  },
  {
    id: 5,
    caption: 'Which planet do we live on?',
    fourOptions: ['Mars', 'Venus', 'Earth', 'Jupiter'],
    correctFourOptionsIndex: 2,
  },
  {
    id: 6,
    caption: "What is the opposite of 'hot'?",
    fourOptions: ['Warm', 'Cold', 'Dry', 'Soft'],
    correctFourOptionsIndex: 1,
  },
  {
    id: 7,
    caption: 'How many hours are there in one day?',
    fourOptions: ['12', '24', '36', '48'],
    correctFourOptionsIndex: 1,
  },
  {
    id: 8,
    caption: '24587 * 45862 ?',
    fourOptions: ['1,227,618,994', '1,17,608,994', '1,127,608,994', '0'],
    correctFourOptionsIndex: 2,
  },
];
