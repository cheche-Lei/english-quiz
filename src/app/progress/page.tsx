'use client';
import { useEffect, useState } from 'react';
import { Progress } from 'antd';
import { useRouter } from 'next/navigation';
import { questions, years, getQuestionsByYear } from '@/lib/data';
import { getSeenIds } from '@/lib/progress';

export default function ProgressPage() {
  const router = useRouter();
  const [seenIds, setSeenIds] = useState<Set<number>>(new Set());

  useEffect(() => { setSeenIds(getSeenIds()); }, []);

  const totalSeen = seenIds.size;
  const totalQ = questions.length;
  const overallPct = totalQ > 0 ? Math.round((totalSeen / totalQ) * 100) : 0;

  return (
    <div>
      <div style={{ color: '#1a1a1a', fontSize: 17, fontWeight: 600, padding: '16px 0 20px' }}>
        學習進度
      </div>

      {/* Overall */}
      <div
        style={{
          background: '#ffffff',
          border: '1px solid #ebebeb',
          borderRadius: 10,
          padding: '18px 18px 14px',
          marginBottom: 20,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ color: '#1a1a1a', fontWeight: 600 }}>整體進度</span>
          <span style={{ color: '#888888' }}>
            {totalSeen} / {totalQ}
          </span>
        </div>
        <Progress
          percent={overallPct}
          strokeColor="#333333"
          trailColor="#f0f0f0"
          format={p => <span style={{ color: '#aaaaaa', fontSize: 12 }}>{p}%</span>}
        />
      </div>

      {/* By year */}
      <div style={{ color: '#cccccc', fontSize: 12, marginBottom: 10 }}>各年度</div>
      {years.map(year => {
        const yqs = getQuestionsByYear(year);
        const ySeen = yqs.filter(q => seenIds.has(q.id)).length;
        const pct = yqs.length > 0 ? Math.round((ySeen / yqs.length) * 100) : 0;
        return (
          <div
            key={year}
            onClick={() => router.push('/vocabulary')}
            style={{
              background: '#ffffff',
              border: '1px solid #ebebeb',
              borderRadius: 8,
              padding: '14px 16px',
              marginBottom: 8,
              cursor: 'pointer',
              transition: 'border-color 0.12s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#d0d0d0')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = '#ebebeb')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ color: '#333333' }}>{year} 年度</span>
              <span style={{ color: pct === 100 ? '#4a9e4a' : '#aaaaaa', fontSize: 13 }}>
                {ySeen} / {yqs.length}
              </span>
            </div>
            <Progress
              percent={pct}
              showInfo={false}
              strokeColor={pct === 100 ? '#4a9e4a' : '#888888'}
              trailColor="#f0f0f0"
              size="small"
            />
          </div>
        );
      })}
    </div>
  );
}
