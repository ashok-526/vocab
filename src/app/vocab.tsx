// src/pages/vocab.tsx
import type { NextPage } from 'next';
import dynamic from 'next/dynamic';
const VocabList = dynamic(() => import('../components/VocabList'), { ssr: false });

const VocabPage: NextPage = () => (
  <div className="container">
    <h1>Vocabulary List</h1>
    <VocabList />
  </div>
);

export default VocabPage;