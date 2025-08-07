// src/components/Quiz.tsx
import { VOCAB } from '../data/vocab';
import { shuffleArray } from '../utils/shuffle';
import { useState } from 'react';
import { auth, db } from '../lib/firebase';
import {
  addDoc,
  collection,
  serverTimestamp
} from 'firebase/firestore';

export default function Quiz() {
  const questions = shuffleArray(VOCAB).slice(0, 10);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);

  const current = questions[idx];
  const choices = shuffleArray([
    current.definition,
    ...shuffleArray(VOCAB.map(i => i.definition).filter(d => d !== current.definition)).slice(0,3)
  ]);

  async function next() {
    if (chosen === current.definition) setScore(s => s+1);
    if (idx + 1 < questions.length) {
      setIdx(idx+1);
      setChosen(null);
    } else {
      const user = auth.currentUser;
      if (user) {
        await addDoc(collection(db, 'attempts'), {
          uid: user.uid,
          score,
          total: questions.length,
          timestamp: serverTimestamp()
        });
      }
    }
  }

  if (idx >= questions.length) {
    return <p>Your Score: {score} / {questions.length}</p>;
  }

  return (
    <div>
      <p>What is the definition of <strong>{current.word}</strong>?</p>
      {choices.map(c => (
        <button
          key={c}
          className={`choice-btn ${
            chosen
              ? c === current.definition
                ? 'correct'
                : c === chosen
                  ? 'incorrect'
                  : ''
              : ''
          }`}
          disabled={!!chosen}
          onClick={() => setChosen(c)}
        >
          {c}
        </button>
      ))}
      {chosen && <button onClick={next}>Next</button>}
      {!chosen && auth.currentUser === null && (
        <p><a href="/login">Log in</a> to save your score.</p>
      )}
    </div>
  );
}