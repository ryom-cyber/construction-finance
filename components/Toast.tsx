'use client';

interface Props {
  message: string;
  visible: boolean;
}

export default function Toast({ message, visible }: Props) {
  return (
    <div
      className="fixed bottom-6 right-6 z-[999] px-4 py-3 rounded-xl text-[13px] border pointer-events-none transition-all duration-200"
      style={{
        background: 'var(--bg3)',
        borderColor: 'var(--border2)',
        color: 'var(--text)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(8px)',
      }}
    >
      {message}
    </div>
  );
}
