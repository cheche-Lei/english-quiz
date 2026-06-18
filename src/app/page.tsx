'use client';
import { useEffect, useState } from 'react';
import { RightOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { questions, vocabQuestions, grammarQuestions } from '@/lib/data';
import { getSeenIds } from '@/lib/progress';

export default function Dashboard() {
  const router = useRouter();
  const [seenIds, setSeenIds] = useState<Set<number>>(new Set());

  useEffect(() => { setSeenIds(getSeenIds()); }, []);

  const vocabDone = vocabQuestions.filter(q => seenIds.has(q.id)).length;
  const grammarDone = grammarQuestions.filter(q => seenIds.has(q.id)).length;
  const totalDone = vocabDone + grammarDone;
  const totalPct = questions.length > 0 ? Math.round((totalDone / questions.length) * 100) : 0;

  const cards = [
    {
      emoji: '📘',
      title: '字彙題',
      sub: 'Vocabulary · Q1–10 每年',
      meta: `${vocabDone} / ${vocabQuestions.length}`,
      path: '/vocabulary',
    },
    {
      emoji: '📖',
      title: '文法題',
      sub: 'Grammar · Q11–25 每年',
      meta: `${grammarDone} / ${grammarQuestions.length}`,
      path: '/grammar',
    },
    {
      emoji: '📊',
      title: '進度',
      sub: `整體完成 ${totalPct}%`,
      meta: `${totalDone} / ${questions.length}`,
      path: '/progress',
    },
  ];

  return (
    <div>
      <div style={{ padding: '28px 0 32px' }}>
        <div style={{ color: '#1a1a1a', fontSize: 21, fontWeight: 700, letterSpacing: -0.4 }}>
          國營英文刷題
        </div>
        <div style={{ color: '#bbbbbb', fontSize: 12, marginTop: 5 }}>
          字彙 · 文法 · 110–114 年
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {cards.map(c => (
          <div
            key={c.path}
            onClick={() => router.push(c.path)}
            style={{
              background: '#ffffff',
              border: '1px solid #ebebeb',
              borderRadius: 10,
              padding: '16px 18px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              transition: 'border-color 0.12s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#d0d0d0')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = '#ebebeb')}
          >
            <span style={{ fontSize: 22, lineHeight: 1, userSelect: 'none' }}>{c.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ color: '#1a1a1a', fontWeight: 600, fontSize: 15 }}>{c.title}</div>
              <div style={{ color: '#bbbbbb', fontSize: 12, marginTop: 2 }}>{c.sub}</div>
            </div>
            <div style={{ color: '#aaaaaa', fontSize: 12, textAlign: 'right', flexShrink: 0 }}>
              {c.meta}
            </div>
            <RightOutlined style={{ color: '#dddddd', fontSize: 11, flexShrink: 0 }} />
          </div>
        ))}
      </div>
    </div>
  );
}
