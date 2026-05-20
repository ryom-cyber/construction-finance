'use client';

import { ConstructionCase, CaseStatus, fmt, grossProfitRate } from '@/lib/data';

interface Props {
  cases: ConstructionCase[];
  filter: string;
  search: string;
  onFilterChange: (f: string) => void;
  onSearchChange: (s: string) => void;
  onRowClick: (id: number) => void;
}

const FILTERS = ['すべて', '進行中', '完了', '請求待ち', '入金遅延'];

function StatusBadge({ status }: { status: CaseStatus }) {
  const styles: Record<CaseStatus, { bg: string; color: string }> = {
    '進行中': { bg: 'rgba(59,130,246,0.12)', color: 'var(--accent2)' },
    '完了': { bg: 'rgba(34,197,94,0.12)', color: 'var(--green)' },
    '請求待ち': { bg: 'rgba(245,158,11,0.12)', color: 'var(--amber)' },
    '入金遅延': { bg: 'rgba(239,68,68,0.12)', color: 'var(--red)' },
  };
  const s = styles[status];
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium"
      style={{ background: s.bg, color: s.color }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'currentColor' }} />
      {status}
    </span>
  );
}

export default function CasesTable({ cases, filter, search, onFilterChange, onSearchChange, onRowClick }: Props) {
  const filtered = cases.filter(c => {
    const matchFilter = filter === 'すべて' || c.status === filter;
    const matchSearch = !search || c.name.includes(search) || c.client.includes(search);
    return matchFilter && matchSearch;
  });

  return (
    <div>
      {/* Filter bar */}
      <div className="flex gap-2 mb-4 items-center flex-wrap">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className="px-3.5 py-1 rounded-full text-xs cursor-pointer border transition-all"
            style={filter === f
              ? { background: 'var(--accent)', borderColor: 'var(--accent)', color: '#fff' }
              : { background: 'transparent', borderColor: 'var(--border2)', color: 'var(--text2)' }
            }
          >
            {f}
          </button>
        ))}
        <input
          type="text"
          placeholder="🔍 案件名・取引先で検索"
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          className="px-3 py-1.5 rounded-lg text-xs outline-none w-[180px] border"
          style={{ background: 'var(--bg3)', borderColor: 'var(--border2)', color: 'var(--text)' }}
        />
      </div>

      {/* Table */}
      <div className="rounded-xl border overflow-hidden" style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {['案件名', '取引先', '工事種別', '請求金額', '原価', '粗利率', '進捗', 'ステータス'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-[11px] tracking-wider uppercase border-b font-medium"
                  style={{ borderColor: 'var(--border)', color: 'var(--text3)', background: 'var(--bg2)' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={8} className="text-center py-12 text-[13px]" style={{ color: 'var(--text3)' }}>該当する案件がありません</td></tr>
            ) : filtered.map(c => {
              const gp = grossProfitRate(c.cost, c.invoice);
              const gpColor = gp >= 30 ? 'var(--green)' : gp >= 20 ? 'var(--amber)' : 'var(--red)';
              const barColor = c.progress === 100 ? 'var(--green)' : c.progress >= 50 ? 'var(--accent)' : 'var(--amber)';
              return (
                <tr
                  key={c.id}
                  onClick={() => onRowClick(c.id)}
                  className="border-b cursor-pointer transition-colors"
                  style={{ borderColor: 'var(--border)' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--bg3)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = ''}
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-[13px]" style={{ color: 'var(--text)' }}>{c.name}</div>
                    <div className="text-[12px] mt-0.5" style={{ color: 'var(--text2)' }}>{c.date}</div>
                  </td>
                  <td className="px-4 py-3 text-[12px]" style={{ color: 'var(--text2)' }}>{c.client}</td>
                  <td className="px-4 py-3">
                    <span className="text-[11px] px-2 py-0.5 rounded" style={{ background: 'var(--bg3)', color: 'var(--text2)' }}>{c.type}</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-[13px]" style={{ color: 'var(--text)' }}>{fmt(c.invoice)}</td>
                  <td className="px-4 py-3 font-mono text-[13px]" style={{ color: 'var(--text2)' }}>{fmt(c.cost)}</td>
                  <td className="px-4 py-3 font-mono text-[13px] font-bold" style={{ color: gpColor }}>{gp}%</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-[100px] h-1.5 rounded overflow-hidden" style={{ background: 'var(--bg3)' }}>
                        <div className="h-full rounded transition-all" style={{ width: `${c.progress}%`, background: barColor }} />
                      </div>
                      <span className="text-[12px]" style={{ color: 'var(--text2)' }}>{c.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
