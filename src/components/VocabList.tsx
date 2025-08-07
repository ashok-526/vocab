// src/components/VocabList.tsx
import { VOCAB, VocabItem } from '../data/vocab';
import { debounce } from '../utils/debounce';
import { useState, useEffect } from 'react';

export default function VocabList() {
  const [filter, setFilter] = useState('');
  const [list, setList] = useState<VocabItem[]>(VOCAB);

  const handleSearch = debounce((q: string) => {
    setList(VOCAB.filter(i => i.word.toLowerCase().includes(q.toLowerCase())));
  }, 300);

  useEffect(() => { handleSearch(filter); }, [filter]);

  return (
    <>
      <input
        placeholder="Search words..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
      />
      <div>
        {list.map(i => (
          <div key={i.word} className="vocab-item">
            <strong>{i.word}</strong>: {i.definition}
          </div>
        ))}
      </div>
    </>
  );
}