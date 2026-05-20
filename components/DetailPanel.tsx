'use client';

import { useState } from 'react';
import { ConstructionCase, CaseStatus, fmt, grossProfitRate } from '@/lib/data';

interface Props {
  case_: ConstructionCase | null;
  onClose: () => void;
  onToast: (msg: string) => void;
}

type Tab = 'summary' | 'cost' | 'invoice';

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

export default function DetailPanel({ case_: c, onClose, onToast }: Props) {
  const [tab, setTab] = useState<Tab>('summary');

  if (!c) return null;

  const gp = grossProfitRate(c.cost, c.invoice);
  const gpColor = gp >= 30 ? 'var(--green)' : gp >= 20 ? 'var(--amber)' : 'var(--red)';

  const costItems = [
    { label: '労務費', key: 'labor' as const, color: 'var(--accent)' },
    { label: '材料費', key: 'material' as const, color: 'var(--purple)' },
    { label: '外注費', key: 'subcontract' as const, color: 'var(--amber)' },
    { label: 'その他', key: 'other' as const, color: 'var(--text3)' },
  ];

  const paidAmt = c.invoices.filter(i => i.status === '入金済').reduce((a, i) => a + i.amt, 0);
  const unpaidAmt = c.invoices.filter(i => i.status !== '入金済').reduce((a, i) => a + i.amt, 0);

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50"
        style={{ background: 'rgba(0,0,0,0.5)' }}
        onClick={onClose}
      />
      {/* Panel */}
      <div
        className="fixed top-0 right-0 w-[480px] h-screen overflow-y-auto z-50 border-l animate-slide-in"
        style={{ background: 'var(--bg2)', borderColor: 'var(--border2)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5 border-b" style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}>
          <div>
            <div className="text-[15px] font-bold" style={{ color: 'var(--text)' }}>{c.name}</div>
            <div className="text-[12px] mt-0.5" style={{ color: 'var(--text2)' }}>{c.client} ／ {c.type}</div>
          </div>
          <button onClick={onClose} className="text-xl px-1 cursor-pointer border-none bg-transparent" style={{ color: 'var(--text2)' }}>✕</button>
        </div>

        {/* Body */}
        <div className="p-6">
          {/* Tabs */}
          <div className="flex gap-1 mb-5 p-1 rounded-lg" style={{ background: 'var(--bg3)' }}>
            {(['summary', 'cost', 'invoice'] as Tab[]).map(t => {
              const labels: Record<Tab, string> = { summary: '概要', cost: '原価内訳', invoice: '請求・入金' };
              return (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className="flex-1 text-center py-1.5 rounded-md text-[12px] cursor-pointer border-none transition-all"
                  style={tab === t
                    ? { background: 'var(--bg2)', color: 'var(--text)', fontWeight: 500 }
                    : { background: 'transparent', color: 'var(--text2)' }
                  }
                >
                  {labels[t]}
                </button>
              );
            })}
          </div>

          {/* Summary tab */}
          {tab === 'summary' && (
            <div>
              <div className="mb-6">
                <div className="text-[11px] tracking-widest uppercase mb-3 pb-2 border-b" style={{ color: 'var(--text3)', borderColor: 'var(--border)' }}>粗利サマリ</div>
                <div className="rounded-lg p-4" style={{ background: 'var(--bg3)' }}>
                  <div className="text-[11px] mb-2.5" style={{ color: 'var(--text3)' }}>粗利率 {gp}%</div>
                  <div className="h-2.5 rounded-md overflow-hidden mb-2" style={{ background: 'var(--bg)' }}>
                    <div className="h-full rounded-md transition-all" style={{ width: `${gp}%`, background: gpColor }} />
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span style={{ color: 'var(--text3)' }}>原価 {fmt(c.cost)}</span>
                    <span style={{ color: 'var(--green)' }}>粗利 {fmt(c.invoice - c.cost)}</span>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-[11px] tracking-widest uppercase mb-3 pb-2 border-b" style={{ color: 'var(--text3)', borderColor: 'var(--border)' }}>案件情報</div>
                <DPRow label="ステータス" value={<StatusBadge status={c.status} />} />
                <DPRow label="工事進捗" value={`${c.progress}%`} />
                <DPRow label="請求金額" value={fmt(c.invoice)} />
                <DPRow label="原価合計" value={fmt(c.cost)} />
                <DPRow label="粗利額" value={fmt(c.invoice - c.cost)} valueColor={gpColor} />
                <DPRow label="粗利率" value={`${gp}%`} valueColor={gpColor} last />
              </div>
            </div>
          )}

          {/* Cost tab */}
          {tab === 'cost' && (
            <div>
              <div className="mb-6">
                <div className="text-[11px] tracking-widest uppercase mb-3 pb-2 border-b" style={{ color: 'var(--text3)', borderColor: 'var(--border)' }}>原価内訳</div>
                {costItems.map(item => {
                  const ratio = Math.round(c.costs[item.key] / c.cost * 100);
                  return (
                    <div key={item.key} className="mb-2.5">
                      <div className="flex justify-between text-[12px] mb-1">
                        <span style={{ color: 'var(--text2)' }}>{item.label}</span>
                        <span className="font-mono" style={{ color: 'var(--text)' }}>{fmt(c.costs[item.key])} ({ratio}%)</span>
                      </div>
                      <div className="h-1.5 rounded overflow-hidden" style={{ background: 'var(--bg3)' }}>
                        <div className="h-full rounded" style={{ width: `${ratio}%`, background: item.color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div>
                <div className="text-[11px] tracking-widest uppercase mb-3 pb-2 border-b" style={{ color: 'var(--text3)', borderColor: 'var(--border)' }}>原価合計</div>
                <DPRow label="原価合計" value={fmt(c.cost)} />
                <DPRow label="請求金額" value={fmt(c.invoice)} />
                <DPRow label="粗利" value={fmt(c.invoice - c.cost)} valueColor={gpColor} last />
              </div>
            </div>
          )}

          {/* Invoice tab */}
          {tab === 'invoice' && (
            <div>
              <div className="mb-6">
                <div className="text-[11px] tracking-widest uppercase mb-3 pb-2 border-b" style={{ color: 'var(--text3)', borderColor: 'var(--border)' }}>入金状況</div>
                <DPRow label="入金済" value={fmt(paidAmt)} valueColor="var(--green)" />
                <DPRow label="未入金" value={fmt(unpaidAmt)} valueColor={unpaidAmt > 0 ? 'var(--amber)' : undefined} last />
              </div>
              <div>
                <div className="text-[11px] tracking-widest uppercase mb-3 pb-2 border-b" style={{ color: 'var(--text3)', borderColor: 'var(--border)' }}>請求明細</div>
                {c.invoices.map((inv, i) => (
                  <div key={i} className="flex justify-between items-center p-3 rounded-lg mb-1.5" style={{ background: 'var(--bg3)' }}>
                    <div>
                      <div className="text-[12px]" style={{ color: 'var(--text)' }}>{inv.label}</div>
                      <div className="text-[11px] mt-0.5" style={{ color: 'var(--text3)' }}>期日: {inv.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[13px]" style={{ color: 'var(--text)' }}>{fmt(inv.amt)}</div>
                      <div className="text-[11px] mt-0.5" style={{ color: inv.status === '入金済' ? 'var(--green)' : 'var(--amber)' }}>{inv.status}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onToast('請求書PDFを出力しました')}
                className="w-full flex justify-center items-center py-2 px-4 rounded-lg text-[13px] mt-2 cursor-pointer border transition-all"
                style={{ background: 'transparent', borderColor: 'var(--border2)', color: 'var(--text2)' }}
              >
                📄 請求書PDF出力
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function DPRow({ label, value, valueColor, last }: { label: string; value: React.ReactNode; valueColor?: string; last?: boolean }) {
  return (
    <div className={`flex justify-between items-center py-2 ${!last ? 'border-b' : ''}`} style={{ borderColor: 'var(--border)' }}>
      <span className="text-[12px]" style={{ color: 'var(--text2)' }}>{label}</span>
      {typeof value === 'string' ? (
        <span className="text-[13px] font-medium font-mono" style={{ color: valueColor || 'var(--text)' }}>{value}</span>
      ) : value}
    </div>
  );
}
