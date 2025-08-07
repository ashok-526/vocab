// src/pages/quiz.tsx
import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
const Quiz = dynamic(() => import('../components/Quiz'), { ssr: false });

const QuizPage: NextPage = () => (
  <div className="container">
    <h1>Vocabulary Quiz</h1>
    <Quiz />
  </div>
);

export default QuizPage;