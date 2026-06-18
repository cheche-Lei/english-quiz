'use client';
import { Modal, Divider } from 'antd';
import { useRouter } from 'next/navigation';
import { wordByName, getWordFrequency, getContextExamples, questionById } from '@/lib/data';

function Sentence({ text, word }: { text: string; word: string }) {
  const regex = new RegExp(`(${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'i');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark
            key={i}
            style={{
              background: '#f0f0f0',
              color: '#1a1a1a',
              borderRadius: 3,
              padding: '0 2px',
              fontWeight: 600,
            }}
          >
            {part}
          </mark>
        ) : (
          <span key={i} style={{ color: '#888888' }}>{part}</span>
        )
      )}
    </>
  );
}

interface Props {
  word: string | null;
  onClose: () => void;
}

export default function WordModal({ word, onClose }: Props) {
  const router = useRouter();
  const wordData = word ? wordByName.get(word.toLowerCase()) : null;
  const freq = wordData ? getWordFrequency(wordData.id) : 0;
  const examples = wordData ? getContextExamples(wordData.id) : [];

  return (
    <Modal
      open={!!word}
      onCancel={onClose}
      footer={null}
      title={
        <span style={{ color: '#1a1a1a', fontSize: 17, fontWeight: 600, letterSpacing: -0.2 }}>
          {word}
        </span>
      }
      styles={{
        content: {
          background: '#ffffff',
          borderRadius: 12,
          border: '1px solid #e8e8e8',
          padding: '20px 20px 24px',
        },
        header: {
          background: '#ffffff',
          borderBottom: '1px solid #f0f0f0',
          paddingBottom: 12,
          marginBottom: 16,
        },
        mask: { backdropFilter: 'blur(4px)', background: 'rgba(0,0,0,0.15)' },
      }}
    >
      {wordData ? (
        <>
          {/* Meta row */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
            {[
              wordData.type === 'content_word' ? '實詞' : '功能詞',
              ...(wordData.part_of_speech ? [wordData.part_of_speech] : []),
              `出現 ${freq} 次`,
            ].map(label => (
              <span
                key={label}
                style={{
                  background: '#f4f4f4',
                  border: '1px solid #e8e8e8',
                  borderRadius: 4,
                  padding: '2px 8px',
                  color: '#aaaaaa',
                  fontSize: 11,
                }}
              >
                {label}
              </span>
            ))}
          </div>

          {/* Meaning */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ color: '#cccccc', fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>
              中文意思
            </div>
            <div style={{ color: wordData.meaning ? '#1a1a1a' : '#cccccc', fontSize: 15, lineHeight: 1.5 }}>
              {wordData.meaning ?? '（尚未建立）'}
            </div>
          </div>

          {/* Context examples */}
          {examples.length > 0 && (
            <>
              <Divider style={{ borderColor: '#f0f0f0', margin: '14px 0' }} />
              <div style={{ color: '#cccccc', fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10 }}>
                語境例句
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {examples.map(ex => {
                  const q = questionById.get(ex.question_id);
                  if (!q) return null;
                  return (
                    <div
                      key={ex.question_id}
                      onClick={() => {
                        onClose();
                        router.push(`/${q.section}/${q.id}`);
                      }}
                      style={{
                        background: '#fafafa',
                        border: '1px solid #efefef',
                        borderRadius: 7,
                        padding: '10px 12px',
                        cursor: 'pointer',
                        transition: 'border-color 0.12s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = '#d8d8d8')}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = '#efefef')}
                    >
                      <div style={{ color: '#cccccc', fontSize: 10, marginBottom: 5 }}>
                        {q.year} 年 · Q{q.number} ·{' '}
                        {q.section === 'vocabulary' ? '字彙' : '文法'}
                        {ex.source === 'option' ? ' · 選項' : ''}
                      </div>
                      <div style={{ fontSize: 13, lineHeight: 1.7 }}>
                        <Sentence text={ex.sentence} word={word ?? ''} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </>
      ) : (
        <div style={{ color: '#cccccc', fontSize: 14 }}>此字未在題庫中記錄</div>
      )}
    </Modal>
  );
}
