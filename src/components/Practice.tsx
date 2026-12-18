import { useState } from 'react';
import { practiceSets, type PracticeSet, type PracticeQuestion } from '../content/practice';

function AnswerBadge({ q }: { q: PracticeQuestion }) {
  if (q.type === 'tf') {
    return q.answer.trim().toUpperCase().startsWith('T') ? (
      <span className="q-ans">✔ TRUE</span>
    ) : (
      <span className="q-ans q-ans-f">✗ FALSE</span>
    );
  }
  return <span className="q-ans">✔ {q.answer}</span>;
}

function QItem({ q, i }: { q: PracticeQuestion; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="quiz-item">
      <div className="q-q">
        <span className="q-idx">Q{i + 1}</span>
        <span dangerouslySetInnerHTML={{ __html: q.q }} />
        <span style={{ color: 'var(--sub)', fontSize: 12 }}>
          （{q.type === 'tf' ? '判断题' : q.type === 'mcq' ? '单选题' : '常规题'}）
        </span>
      </div>
      {q.options && (
        <div className="q-opts">
          {q.options.map((o, j) => (
            <div key={j} dangerouslySetInnerHTML={{ __html: o }} />
          ))}
        </div>
      )}
      <button className="q-btn" onClick={() => setOpen((s) => !s)}>
        {open ? '收起答案' : '查看答案'}
      </button>
      {open && (
        <div className="q-reveal">
          <div>
            <AnswerBadge q={q} />
          </div>
          {q.explain && <div className="q-exp" dangerouslySetInnerHTML={{ __html: q.explain }} />}
        </div>
      )}
    </div>
  );
}

function SetBlock({ set }: { set: PracticeSet }) {
  const [tab, setTab] = useState<'tf' | 'mcq' | 'sa'>('tf');
  const qs = set[tab];
  return (
    <section className="card" style={{ marginBottom: 28 }}>
      <div className="mod-head">
        <div>
          <div className="mod-num">{set.title}</div>
          <h2>{set.subtitle}</h2>
          <div className="mod-desc" style={{ marginTop: 6 }}>
            {set.scope} · 判断 {set.tf.length} 题 / 选择 {set.mcq.length} 题 / 常规 {set.sa.length} 题
          </div>
        </div>
      </div>
      <div className="ptabs">
        {(
          [
            ['tf', `判断题 (${set.tf.length})`],
            ['mcq', `选择题 (${set.mcq.length})`],
            ['sa', `常规题 (${set.sa.length})`],
          ] as const
        ).map(([k, label]) => (
          <button key={k} className={`ptab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>
            {label}
          </button>
        ))}
      </div>
      <div className="quiz">
        <div className="q-hint">
          老师说期末就考类似作业的题（不考 coding）——先自己作答，再点开核对。
          {tab === 'tf' && ' 判断题答案：绿色 ✔ = TRUE，红色 ✗ = FALSE。'}
        </div>
        {qs.map((q, i) => (
          <QItem key={i} q={q} i={i} />
        ))}
      </div>
    </section>
  );
}

export default function Practice() {
  return (
    <main className="page">
      <div className="page-inner">
        <div className="mod-head" style={{ marginBottom: 20 }}>
          <div>
            <div className="mod-num">📋 PRACTICE</div>
            <h1>作业题库 · 边学边练</h1>
            <div className="mod-desc" style={{ marginTop: 8 }}>
              收录 Assignment 1–4 的全部非 coding 题目（判断 / 选择 / 常规题），覆盖期末考试题型：
              20 判断 + 20 选择 + 2 常规。group project 与 coding 题不在考试范围，已剔除。
            </div>
          </div>
        </div>
        {practiceSets.map((s) => (
          <SetBlock key={s.id} set={s} />
        ))}
      </div>
    </main>
  );
}
