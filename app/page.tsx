'use client';

import { useState, useCallback } from 'react';
import Sidebar from '@/components/Sidebar';
import KPIGrid from '@/components/KPIGrid';
import CasesTable from '@/components/CasesTable';
import DetailPanel from '@/components/DetailPanel';
import AddCaseModal from '@/components/AddCaseModal';
import Toast from '@/components/Toast';
import { initialCases, ConstructionCase } from '@/lib/data';

export default function Dashboard() {
  const [cases, setCases] = useState<ConstructionCase[]>(initialCases);
  const [filter, setFilter] = useState('すべて');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toast, setToast] = useState({ message: '', visible: false });

  const showToast = useCallback((msg: string) => {
    setToast({ message: msg, visible: true });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 2500);
  }, []);

  const selectedCase = cases.find(c => c.id === selectedId) ?? null;

  const handleAdd = (c: ConstructionCase) => {
    setCases(prev => [...prev, c]);
  };

  const filteredCount = cases
    .filter(c => filter === 'すべて' || c.status === filter)
    .filter(c => !search || c.name.includes(search) || c.client.includes(search))
    .length;

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg)' }}>
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-7 py-4 border-b sticky top-0 z-10"
          style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}>
          <div className="text-base font-bold" style={{ color: 'var(--text)' }}>工事原価・請求 一元管理</div>
          <div className="flex gap-2.5 items-center">
            <button
              onClick={() => showToast('CSVをエクスポートしました')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-medium cursor-pointer border transition-all"
              style={{ background: 'transparent', borderColor: 'var(--border2)', color: 'var(--text2)' }}
            >
              📤 CSV出力
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-medium cursor-pointer border-none"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              ＋ 新規案件
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-7 py-6">
          <KPIGrid cases={cases} />

          <div className="flex items-center justify-between mb-3.5">
            <div className="text-sm font-bold" style={{ color: 'var(--text)' }}>工事案件一覧</div>
            <div className="text-[12px]" style={{ color: 'var(--text3)' }}>{filteredCount}件</div>
          </div>

          <CasesTable
            cases={cases}
            filter={filter}
            search={search}
            onFilterChange={setFilter}
            onSearchChange={setSearch}
            onRowClick={setSelectedId}
          />
        </div>
      </div>

      {selectedCase && (
        <DetailPanel
          case_={selectedCase}
          onClose={() => setSelectedId(null)}
          onToast={showToast}
        />
      )}

      {showAddModal && (
        <AddCaseModal
          onAdd={handleAdd}
          onClose={() => setShowAddModal(false)}
          onToast={showToast}
          nextId={cases.length + 1}
        />
      )}

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}
