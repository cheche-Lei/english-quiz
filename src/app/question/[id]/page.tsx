'use client';
import { useState, useEffect, useCallback } from 'react';
import { Tag, Typography, Modal, Divider } from 'antd';
import { ArrowLeftOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { questionById, wordByName, getQuestionsForWord, getWordFrequency } from '@/lib/data';
import { markSeen } from '@/lib/progress';

const { Text } = Typography;

// Renders text with every English word wrapped in a clickable span
function ClickableText({
  text,
  onWord,
}: {
  text: string;
  onWord: (w: string) => void;
}) {
  const tokens = text.split(/(\b[A-Za-z][A-Za-z'-]*\b)/);
  return (
    <>
      {tokens.map((tok, i) =>
        /^[A-Za-z][A-Za-z'-]*$/.test(tok) ? (
          <span
            key={i}
            onClick={e => { e.stopPropagation(); onWord(tok); }}
            style={{
              cursor: 'pointer',
              borderBottom: '1px dotted #444',
              transition: 'color 0.1s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#4a9eff')}
            onMouseLeave={e => (e.currentTarget.style.color = 'inherit')}
          >
            {tok}
          </span>
        ) : (
          <span key={i}>{tok}</span>
        )
      )}
    </>
  );
}

export default function QuestionPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const id = Number(params.id);
  const q = questionById.get(id);

  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [wordModal, setWordModal] = useState<string | null>(null);

  // Reset state when question changes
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
      <div style={{ padding: 20 }}>
        <Text style={{ color: '#666' }}>找不到題目 #{params.id}</Text>
      </div>
    );
  }

  // Navigation: sort all IDs
  const allIds = Array.from(questionById.keys()).sort((a, b) => a - b);
  const idx = allIds.indexOf(id);
  const prevId = idx > 0 ? allIds[idx - 1] : null;
  const nextId = idx < allIds.length - 1 ? allIds[idx + 1] : null;

  const correctAnswers = q.answer.split('/');

  const optionStyle = (key: string): React.CSSProperties => {
    if (!revealed) return { borderColor: '#2a2a2a' };
    if (correctAnswers.includes(key))
      return { borderColor: '#52c41a', background: '#0d2b0d' };
    if (key === selected)
      return { borderColor: '#ff4d4f', background: '#2b0d0d' };
    return { borderColor: '#2a2a2a', opacity: 0.45 };
  };

  const optionTextColor = (key: string) => {
    if (!revealed) return '#c0c0c0';
    if (correctAnswers.includes(key)) return '#52c41a';
    if (key === selected) return '#ff7875';
    return '#666';
  };

  // Word modal data
  const wordData = wordModal ? wordByName.get(wordModal.toLowerCase()) : null;
  const wordFreq = wordData ? getWordFrequency(wordData.id) : 0;
  const wordQuestions = wordData ? getQuestionsForWord(wordData.id).slice(0, 6) : [];

  return (
    <div>
      {/* Top bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '12px 0 16px',
        }}
      >
        <ArrowLeftOutlined
          onClick={() => router.push('/questions')}
          style={{ color: '#666', fontSize: 18, cursor: 'pointer', padding: 4 }}
        />
        <Tag color="blue" style={{ margin: 0 }}>{q.year} 年</Tag>
        <Tag color={q.section === 'vocabulary' ? 'cyan' : 'purple'} style={{ margin: 0 }}>
          {q.section === 'vocabulary' ? '字彙' : '文法'}
        </Tag>
        <Text style={{ color: '#444', marginLeft: 'auto', fontSize: 12 }}>
          #{q.number} · {idx + 1}/{allIds.length}
        </Text>
      </div>

      {/* Question */}
      <div
        style={{
          background: '#1a1a1a',
          border: '1px solid #2a2a2a',
          borderRadius: 10,
          padding: '18px 16px',
          marginBottom: 14,
          fontSize: 15,
          color: '#ddd',
          lineHeight: 1.85,
        }}
      >
        <ClickableText text={q.question} onWord={setWordModal} />
      </div>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {q.options.map(opt => (
          <div
            key={opt.key}
            onClick={() => handleSelect(opt.key)}
            style={{
              background: '#1a1a1a',
              border: '1px solid',
              borderRadius: 8,
              padding: '12px 14px',
              cursor: revealed ? 'default' : 'pointer',
              display: 'flex',
              gap: 12,
              alignItems: 'flex-start',
              transition: 'all 0.18s',
              ...optionStyle(opt.key),
            }}
          >
            <Text
              style={{
                color: optionTextColor(opt.key),
                fontWeight: 700,
                minWidth: 20,
                fontSize: 14,
              }}
            >
              {opt.key}
            </Text>
            <Text style={{ color: optionTextColor(opt.key), fontSize: 14, flex: 1 }}>
              <ClickableText text={opt.text} onWord={setWordModal} />
            </Text>
          </div>
        ))}
      </div>

      {/* Answer banner */}
      {revealed && (
        <div
          style={{
            marginTop: 14,
            background: '#0d2b0d',
            border: '1px solid #2a5c2a',
            borderRadius: 8,
            padding: '10px 14px',
            color: '#52c41a',
            fontSize: 14,
          }}
        >
          ✓ 正確答案：({q.answer})
        </div>
      )}

      {/* Navigation buttons */}
      <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
        <button
          disabled={!prevId}
          onClick={() => prevId && router.push(`/question/${prevId}`)}
          style={{
            flex: 1,
            background: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: 8,
            color: prevId ? '#a0a0a0' : '#333',
            padding: '11px 0',
            cursor: prevId ? 'pointer' : 'not-allowed',
            fontSize: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <LeftOutlined /> 上一題
        </button>
        <button
          disabled={!nextId}
          onClick={() => nextId && router.push(`/question/${nextId}`)}
          style={{
            flex: 1,
            background: nextId ? '#1a3a6a' : '#1a1a1a',
            border: `1px solid ${nextId ? '#4a9eff' : '#2a2a2a'}`,
            borderRadius: 8,
            color: nextId ? '#4a9eff' : '#333',
            padding: '11px 0',
            cursor: nextId ? 'pointer' : 'not-allowed',
            fontSize: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          下一題 <RightOutlined />
        </button>
      </div>

      {/* Word Modal */}
      <Modal
        open={!!wordModal}
        onCancel={() => setWordModal(null)}
        footer={null}
        title={
          <span style={{ color: '#e0e0e0', fontSize: 18, fontWeight: 600 }}>
            {wordModal}
          </span>
        }
        styles={{ content: { background: '#1e1e1e', borderRadius: 12 }, header: { background: '#1e1e1e' } }}
      >
        {wordData ? (
          <>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <Tag color={wordData.type === 'content_word' ? 'blue' : 'default'}>
                {wordData.type === 'content_word' ? '實詞' : '功能詞'}
              </Tag>
              {wordData.phonetic && <Tag>{wordData.phonetic}</Tag>}
            </div>
            <div style={{ marginBottom: 12 }}>
              <Text style={{ color: '#666', fontSize: 12 }}>意義</Text>
              <div style={{ color: wordData.meaning ? '#e0e0e0' : '#444', marginTop: 4 }}>
                {wordData.meaning ?? '（尚未建立）'}
              </div>
            </div>
            <Divider style={{ borderColor: '#2a2a2a', margin: '12px 0' }} />
            <div style={{ marginBottom: 12 }}>
              <Text style={{ color: '#666', fontSize: 12 }}>出現頻率</Text>
              <div style={{ color: '#4a9eff', fontWeight: 700, fontSize: 18, marginTop: 2 }}>
                {wordFreq} 次
              </div>
            </div>
            <Divider style={{ borderColor: '#2a2a2a', margin: '12px 0' }} />
            <Text style={{ color: '#666', fontSize: 12, display: 'block', marginBottom: 8 }}>
              出現題目（最多 6 筆）
            </Text>
            {wordQuestions.map(wq => (
              <div
                key={wq.id}
                onClick={() => {
                  setWordModal(null);
                  router.push(`/question/${wq.id}`);
                }}
                style={{
                  padding: '8px 0',
                  borderBottom: '1px solid #2a2a2a',
                  cursor: 'pointer',
                  fontSize: 13,
                }}
              >
                <span style={{ color: '#4a9eff' }}>
                  {wq.year} #{wq.number}
                </span>
                <span style={{ color: '#555', marginLeft: 8 }}>
                  {wq.question.slice(0, 45)}…
                </span>
              </div>
            ))}
          </>
        ) : (
          <Text style={{ color: '#555' }}>此字未在題庫中記錄</Text>
        )}
      </Modal>
    </div>
  );
}
