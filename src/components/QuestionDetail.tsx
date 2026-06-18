'use client';
import { useState, useEffect, useCallback } from 'react';
import { ArrowLeftOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { questionById, questions } from '@/lib/data';
import { markSeen } from '@/lib/progress';
import ClickableText from './ClickableText';
import WordModal from './WordModal';

interface Props {
  id: number;
  section: 'vocabulary' | 'grammar';
}

export default function QuestionDetail({ id, section }: Props) {
  const router = useRouter();
  const q = questionById.get(id);

  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [wordModal, setWordModal] = useState<string | null>(null);

  useEffect(() => {
    setSelected(null);
    setRevealed(false);
  }, [id]);

  const handleSelect = useCallback(
    (key: string) => {
      if (revealed) return;
      setSelected(key);
      setRevealed(true);
      markSeen(id);
    },
    [revealed, id]
  );

  if (!q) {
    return (
      <div style={{ padding: '40px 0', textAlign: 'center', color: '#bbbbbb' }}>
        找不到題目 #{id}
      </div>
    );
  }

  const sectionQs = questions
    .filter(x => x.section === section)
    .sort((a, b) => a.id - b.id);
  const idx = sectionQs.findIndex(x => x.id === id);
  const prevId = idx > 0 ? sectionQs[idx - 1].id : null;
  const nextId = idx < sectionQs.length - 1 ? sectionQs[idx + 1].id : null;
  const basePath = `/${section}`;

  const correctAnswers = q.answer.split('/');

  const optionBorder = (key: string) => {
    if (!revealed) return '#e8e8e8';
    if (correctAnswers.includes(key)) return '#a8d8a8';
    if (key === selected) return '#f0a8a8';
    return '#efefef';
  };

  const optionBg = (key: string) => {
    if (!revealed) return '#ffffff';
    if (correctAnswers.includes(key)) return '#f0faf0';
    if (key === selected) return '#fef0f0';
    return '#fafafa';
  };

  const optionColor = (key: string) => {
    if (!revealed) return '#333333';
    if (correctAnswers.includes(key)) return '#2a7a2a';
    if (key === selected) return '#cc3333';
    return '#cccccc';
  };

  const labelStyle: React.CSSProperties = {
    background: '#f4f4f4',
    border: '1px solid #e8e8e8',
    borderRadius: 4,
    padding: '1px 8px',
    color: '#aaaaaa',
    fontSize: 11,
  };

  return (
    <div>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 0 16px' }}>
        <ArrowLeftOutlined
          onClick={() => router.push(basePath)}
          style={{ color: '#aaaaaa', fontSize: 15, cursor: 'pointer', padding: '4px 6px 4px 0' }}
        />
        <span style={labelStyle}>{q.year} 年</span>
        <span style={labelStyle}>{section === 'vocabulary' ? '字彙' : '文法'}</span>
        <span style={{ ...labelStyle, marginLeft: 'auto' }}>
          {idx + 1} / {sectionQs.length}
        </span>
      </div>

      {/* Question stem */}
      <div
        style={{
          background: '#ffffff',
          border: '1px solid #e8e8e8',
          borderRadius: 10,
          padding: '18px 16px',
          marginBottom: 10,
          fontSize: 15,
          color: '#1a1a1a',
          lineHeight: 1.95,
        }}
      >
        <ClickableText text={q.question} onWord={setWordModal} />
      </div>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {q.options.map(opt => (
          <div
            key={opt.key}
            onClick={() => handleSelect(opt.key)}
            style={{
              background: optionBg(opt.key),
              border: `1px solid ${optionBorder(opt.key)}`,
              borderRadius: 8,
              padding: '11px 14px',
              cursor: revealed ? 'default' : 'pointer',
              display: 'flex',
              gap: 12,
              alignItems: 'flex-start',
              transition: 'all 0.15s',
              opacity: revealed && !correctAnswers.includes(opt.key) && opt.key !== selected ? 0.4 : 1,
            }}
          >
            <span
              style={{
                color: optionColor(opt.key),
                fontWeight: 700,
                minWidth: 18,
                fontSize: 13,
                lineHeight: 1.6,
              }}
            >
              {opt.key}
            </span>
            <span style={{ color: optionColor(opt.key), fontSize: 14, flex: 1, lineHeight: 1.6 }}>
              <ClickableText text={opt.text} onWord={setWordModal} />
            </span>
          </div>
        ))}
      </div>

      {/* Answer banner */}
      {revealed && (
        <div
          style={{
            marginTop: 10,
            background: '#f0faf0',
            border: '1px solid #a8d8a8',
            borderRadius: 7,
            padding: '9px 14px',
            color: '#2a7a2a',
            fontSize: 13,
          }}
        >
          ✓ 正確答案：{q.answer}
        </div>
      )}

      {/* Navigation */}
      <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
        <button
          disabled={!prevId}
          onClick={() => prevId && router.push(`${basePath}/${prevId}`)}
          style={{
            flex: 1,
            background: '#ffffff',
            border: '1px solid #e8e8e8',
            borderRadius: 8,
            color: prevId ? '#888888' : '#dddddd',
            padding: '10px 0',
            cursor: prevId ? 'pointer' : 'not-allowed',
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            fontFamily: 'inherit',
          }}
        >
          <LeftOutlined /> 上一題
        </button>
        <button
          disabled={!nextId}
          onClick={() => nextId && router.push(`${basePath}/${nextId}`)}
          style={{
            flex: 1,
            background: nextId ? '#1a1a1a' : '#ffffff',
            border: `1px solid ${nextId ? '#1a1a1a' : '#e8e8e8'}`,
            borderRadius: 8,
            color: nextId ? '#ffffff' : '#dddddd',
            padding: '10px 0',
            cursor: nextId ? 'pointer' : 'not-allowed',
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            fontFamily: 'inherit',
          }}
        >
          下一題 <RightOutlined />
        </button>
      </div>

      <WordModal word={wordModal} onClose={() => setWordModal(null)} />
    </div>
  );
}
