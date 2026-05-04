'use client';

const CONTROLS = [
  { key: '← → / A D', action: '移動' },
  { key: 'Z / Q', action: '左回転' },
  { key: 'X / E', action: '右回転' },
  { key: '↓ / S', action: '落下加速' },
  { key: 'Space', action: 'ハードドロップ' },
  { key: 'P / Esc', action: '一時停止' },
];

export function ControlsPanel() {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(12px)',
        borderColor: 'rgba(255,255,255,0.1)',
      }}
      className="border rounded-xl p-4 flex flex-col gap-2"
    >
      <span className="text-[10px] font-bold tracking-[0.2em] text-purple-300 uppercase mb-1">Controls</span>
      {CONTROLS.map(({ key, action }) => (
        <div key={key} className="flex items-center justify-between gap-4">
          <span
            style={{
              background: 'rgba(168,85,247,0.15)',
              borderColor: 'rgba(168,85,247,0.3)',
            }}
            className="border rounded px-1.5 py-0.5 text-[10px] font-mono text-purple-200 whitespace-nowrap"
          >
            {key}
          </span>
          <span className="text-[11px] text-white/60 whitespace-nowrap">{action}</span>
        </div>
      ))}
    </div>
  );
}
