'use client';

import { ConstructionCase, fmt } from '@/lib/data';

interface Props {
  cases: ConstructionCase[];
}

export default function KPIGrid({ cases }: Props) {
  const totalInvoice = cases.reduce((a, c) => a + c.invoice, 0);
  const totalCost = cases.reduce((a, c) => a + c.cost, 0);
  const totalProfit = totalInvoice - totalCost;
  const profitRate = Math.round((totalProfit / totalInvoice) * 100);
  const unpaid = cases.filter(c => c.status === '請求待ち' || c.status === '入金遅延').reduce((a, c) => a + c.invoice, 0);
  const overdue = cases.filter(c => c.status === '入金遅延').reduce((a, c) => a + c.invoice, 0);

  const rateColor = profitRate >= 30 ? 'var(--green)' : profitRate >= 20 ? 'var(--amber)' : 'var(--red)';
  const rateLabel = profitRate >= 30 ? '優良' : profitRate >= 20 ? '標準' : '要注意';
  const rateBg = profitRate >= 30 ? 'rgba(34,197,94,0.12)' : profitRate >= 20 ? 'rgba(245,158,11,0.12)' : 'rgba(239,68,68,0.12)';

  return (
    <div className="grid grid-cols-4 gap-3.5 mb-7">
      <KPICard label="総請求金額" value={`${(totalInvoice / 10000).toFixed(0)}`} unit="万円" sub={`${cases.length}案件`} />
      <KPICard
        label="総原価"
        value={`${(totalCost / 10000).toFixed(0)}`}
        unit="万円"
        badge={{ text: `粗利 ${(totalProfit / 10000).toFixed(0)}万円`, bg: 'rgba(34,197,94,0.12)', color: 'var(--green)' }}
      />
      <KPICard
        label="平均粗利率"
        value={`${profitRate}`}
        unit="%"
        badge={{ text: rateLabel, bg: rateBg, color: rateColor }}
      />
      <KPICard
        label="未入金残高"
        value={`${(unpaid / 10000).toFixed(0)}`}
        unit="万円"
        badge={overdue > 0
          ? { text: `遅延 ${(overdue / 10000).toFixed(0)}万円`, bg: 'rgba(239,68,68,0.12)', color: 'var(--red)' }
          : { text: '遅延なし', bg: 'rgba(34,197,94,0.12)', color: 'var(--green)' }
        }
      />
    </div>
  );
}

interface KPICardProps {
  label: string;
  value: string;
  unit: string;
  sub?: string;
  badge?: { text: string; bg: string; color: string };
}

function KPICard({ label, value, unit, sub, badge }: KPICardProps) {
  return (
    <div className="rounded-xl p-[18px_20px] border" style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}>
      <div className="text-[11px] tracking-widest uppercase mb-2.5" style={{ color: 'var(--text3)' }}>{label}</div>
      <div className="text-[22px] font-bold font-mono" style={{ color: 'var(--text)' }}>
        {value}<span className="text-sm">{unit}</span>
      </div>
      {sub && <div className="text-[11px] mt-1.5" style={{ color: 'var(--text3)' }}>{sub}</div>}
      {badge && (
        <div className="inline-flex items-center gap-1 text-[11px] font-medium px-1.5 py-0.5 rounded-full mt-1.5"
          style={{ background: badge.bg, color: badge.color }}>
          {badge.text}
        </div>
      )}
    </div>
  );
}
