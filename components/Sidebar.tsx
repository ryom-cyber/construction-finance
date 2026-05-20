'use client';

const navItems = [
  { section: 'メイン' },
  { icon: '📊', label: 'ダッシュボード', active: true },
  { icon: '🏗️', label: '工事案件' },
  { icon: '📄', label: '請求書' },
  { section: '管理' },
  { icon: '💴', label: '原価管理' },
  { icon: '📈', label: '収支レポート' },
  { icon: '🏢', label: '取引先' },
  { section: '設定' },
  { icon: '⚙️', label: '設定' },
];

export default function Sidebar() {
  return (
    <aside className="w-[220px] min-w-[220px] flex flex-col py-5 border-r" style={{ background: 'var(--bg2)', borderColor: 'var(--border)' }}>
      <div className="px-5 pb-6 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="text-[13px] font-bold tracking-wide" style={{ color: 'var(--text)' }}>⬛ 工事管理</div>
        <div className="text-[10px] mt-0.5 tracking-widest uppercase" style={{ color: 'var(--text3)' }}>Finance Dashboard</div>
      </div>

      <nav className="flex-1 px-2.5 pt-4">
        {navItems.map((item, i) => {
          if ('section' in item) {
            return (
              <div key={i} className="text-[10px] tracking-widest uppercase px-3 pt-4 pb-1.5" style={{ color: 'var(--text3)' }}>
                {item.section}
              </div>
            );
          }
          return (
            <div
              key={i}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg cursor-pointer text-[13px] mb-0.5 transition-all"
              style={item.active
                ? { background: 'rgba(59,130,246,0.15)', color: 'var(--accent2)' }
                : { color: 'var(--text2)' }
              }
              onMouseEnter={e => { if (!item.active) { (e.currentTarget as HTMLElement).style.background = 'var(--bg3)'; (e.currentTarget as HTMLElement).style.color = 'var(--text)'; } }}
              onMouseLeave={e => { if (!item.active) { (e.currentTarget as HTMLElement).style.background = ''; (e.currentTarget as HTMLElement).style.color = 'var(--text2)'; } }}
            >
              <span className="text-base w-5 text-center">{item.icon}</span>
              {item.label}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
