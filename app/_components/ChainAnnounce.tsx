'use client';

interface Props {
  chain: number;
  visible: boolean;
}

export function ChainAnnounce({ chain, visible }: Props) {
  if (!visible || chain <= 0) return null;
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
      <div
        key={chain}
        style={{ textShadow: '0 0 30px rgba(234,179,8,0.9), 0 0 60px rgba(234,179,8,0.5)' }}
        className="animate-chain-announce text-4xl font-black text-yellow-400 text-center select-none"
      >
        {chain}<br />
        <span className="text-2xl">CHAIN!!</span>
      </div>
    </div>
  );
}
