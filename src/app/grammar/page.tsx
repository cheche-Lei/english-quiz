'use client';
import { useEffect, useState, useMemo } from 'react';
import { Select } from 'antd';
import { CheckCircleFilled } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { grammarQuestions, years } from '@/lib/data';
import { getSeenIds } from '@/lib/progress';

export default function GrammarPage() {
  const router = useRouter();
  const [selectedYear, setSelectedYear] = useState<number | undefined>();
  const [seenIds, setSeenIds] = useState<Set<number>>(new Set());

  useEffect(() => { setSeenIds(getSeenIds()); }, []);

  const filtered = useMemo(
    () => selectedYear ? grammarQuestions.filter(q => q.year === selectedYear) : grammarQuestions,
    [selectedYear]
  );

  const done = filtered.filter(q => seenIds.has(q.id)).length;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0 14px' }}>
        <div>
          <span style={{ color: '#1a1a1a', fontSize: 17, fontWeight: 600 }}>文法題</span>
          <span style={{ color: '#cccccc', fontSize: 12, marginLeft: 10 }}>
            {done} / {filtered.length}
          </span>
        </div>
        <Select
          placeholder="全部年度"
          allowClear
          style={{ width: 108 }}
          options={years.map(y => ({ label: `${y} 年`, value: y }))}
          onChange={v => setSelectedYear(v)}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {filtered.map(q => {
          const seen = seenIds.has(q.id);
          return (
            <div
              key={q.id}
              onClick={() => router.push(`/grammar/${q.id}`)}
              style={{
                background: '#ffffff',
                border: `1px solid ${seen ? '#d4ecd4' : '#ebebeb'}`,
                borderRadius: 8,
                padding: '11px 14px',
                cursor: 'pointer',
                transition: 'border-color 0.12s',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = seen ? '#b8ddb8' : '#d0d0d0')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = seen ? '#d4ecd4' : '#ebebeb')}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ color: '#cccccc', fontSize: 11 }}>
                  {q.year} 年 · Q{q.number}
                </span>
                {seen && <CheckCircleFilled style={{ color: '#8ccc8c', fontSize: 12 }} />}
              </div>
              <div
                style={{
                  color: seen ? '#bbbbbb' : '#333333',
                  fontSize: 13,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  lineHeight: 1.6,
                }}
              >
                {q.question}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
