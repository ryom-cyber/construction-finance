'use client';

import { useState } from 'react';
import { ConstructionCase } from '@/lib/data';

interface Props {
  onAdd: (c: ConstructionCase) => void;
  onClose: () => void;
  onToast: (msg: string) => void;
  nextId: number;
}

export default function AddCaseModal({ onAdd, onClose, onToast, nextId }: Props) {
  const [name, setName] = useState('');
  const [client, setClient] = useState('');
  const [type, setType] = useState('');
  const [invoice, setInvoice] = useState('');
  const [cost, setCost] = useState('');

  const handleAdd = () => {
    if (!name || !client || !invoice) {
      onToast('⚠️ 案件名・取引先・請求金額は必須です');
      return;
    }
    const inv = parseInt(invoice) || 0;
    const cst = parseInt(cost) || 0;
    const newCase: ConstructionCase = {
      id: nextId,
      name,
      client,
      type: type || '工事',
      invoice: inv,
      cost: cst,
      progress: 0,
      status: '進行中',
      date: new Date().toISOString().slice(0, 7),
      costs: {
        labor: Math.round(cst * 0.4),
        material: Math.round(cst * 0.4),
        subcontract: Math.round(cst * 0.15),
        other: Math.round(cst * 0.05),
      },
      invoices: [{ label: '一括払い', amt: inv, status: '未入金', date: '未設定' }],
    };
    onAdd(newCase);
    onClose();
    onToast('✅ 案件を登録しました');
  };

  return (
    <>
      <div className="fixed inset-0 z-50" style={{ background: 'rgba(0,0,0,0.6)' }} onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
        <div className="rounded-2xl p-7 w-[480px] max-w-[95vw] pointer-events-auto border" style={{ background: 'var(--bg2)', borderColor: 'var(--border2)' }}>
          <div className="text-base font-bold mb-5" style={{ color: 'var(--text)' }}>＋ 新規工事案件</div>

          <FormRow label="案件名">
            <FormInput value={name} onChange={setName} placeholder="例：〇〇ビル 内装工事" />
          </FormRow>
          <FormRow label="取引先">
            <FormInput value={client} onChange={setClient} placeholder="例：株式会社〇〇" />
          </FormRow>
          <FormRow label="工事種別">
            <FormInput value={type} onChange={setType} placeholder="例：内装工事 / 設備工事" />
          </FormRow>

          <div className="grid grid-cols-2 gap-3">
            <FormRow label="請求金額（円）">
              <FormInput value={invoice} onChange={setInvoice} placeholder="3000000" type="number" />
            </FormRow>
            <FormRow label="原価（円）">
              <FormInput value={cost} onChange={setCost} placeholder="2100000" type="number" />
            </FormRow>
          </div>

          <div className="flex justify-end gap-2.5 mt-5">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-medium cursor-pointer border transition-all"
              style={{ background: 'transparent', borderColor: 'var(--border2)', color: 'var(--text2)' }}
            >
              キャンセル
            </button>
            <button
              onClick={handleAdd}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-medium cursor-pointer border-none transition-all"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              登録する
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function FormRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-3.5">
      <div className="text-[11px] tracking-wider uppercase mb-1.5" style={{ color: 'var(--text3)' }}>{label}</div>
      {children}
    </div>
  );
}

function FormInput({ value, onChange, placeholder, type = 'text' }: { value: string; onChange: (v: string) => void; placeholder: string; type?: string }) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2.5 rounded-lg text-[13px] outline-none border"
      style={{ background: 'var(--bg3)', borderColor: 'var(--border2)', color: 'var(--text)' }}
    />
  );
}
