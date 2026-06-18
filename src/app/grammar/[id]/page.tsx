'use client';
import QuestionDetail from '@/components/QuestionDetail';

export default function GrammarQuestionPage({ params }: { params: { id: string } }) {
  return <QuestionDetail id={Number(params.id)} section="grammar" />;
}
