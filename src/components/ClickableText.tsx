'use client';

interface Props {
  text: string;
  onWord: (w: string) => void;
}

export default function ClickableText({ text, onWord }: Props) {
  const tokens = text.split(/(\b[A-Za-z][A-Za-z'-]*\b)/);
  return (
    <>
      {tokens.map((tok, i) =>
        /^[A-Za-z][A-Za-z'-]*$/.test(tok) ? (
          <span
            key={i}
            onClick={e => { e.stopPropagation(); onWord(tok); }}
            style={{ cursor: 'pointer', borderBottom: '1px dotted #cccccc' }}
            onMouseEnter={e => {
              e.currentTarget.style.borderBottomColor = '#888888';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderBottomColor = '#cccccc';
            }}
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
