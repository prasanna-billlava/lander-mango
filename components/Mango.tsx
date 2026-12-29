export function Mango({ x = 0, y = 0, size = 1, turn = 0, id }: { x?: number; y?: number; size?: number; turn?: number; id: string }) {
  const body = "M100 0C160 0 208 58 202 132C196 208 142 264 86 257C28 250-6 192 4 126C14 54 48 0 100 0Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size}) translate(-100 0)`}>
      <defs>
        <linearGradient id={`${id}-skin`} x1=".1" y1=".9" x2=".85" y2=".05">
          <stop offset="0" stopColor="#ffc62e" />
          <stop offset=".6" stopColor="#ffa51f" />
          <stop offset="1" stopColor="#e4512a" />
        </linearGradient>
        <clipPath id={`${id}-clip`}><path d={body} /></clipPath>
      </defs>
      <path d={body} fill={`url(#${id}-skin)`} />
      <g clipPath={`url(#${id}-clip)`}>
        <path d="M150-10C190 90 160 210 60 270H230V-10Z" fill="#a82c14" opacity=".2" />
        <path d="M34 160C24 110 44 52 78 34C62 72 54 116 56 164C56 184 38 182 34 160Z" fill="#fff2b8" opacity=".65" />
      </g>
      <path d="M92 6Q100-6 110 6Q100 14 92 6Z" fill="#5a3a1c" />
    </g>
  );
}

export function Leaf({ x, y, turn, size = 1, dark = false }: { x: number; y: number; turn: number; size?: number; dark?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      <path d="M0 0C50-46 170-48 260 0C170 40 50 40 0 0Z" fill={dark ? "#1b6a43" : "#4c9a45"} />
      <path d="M0 0C50 40 170 40 260 0Z" fill={dark ? "#145636" : "#357f3c"} />
      <path d="M0 0H250" stroke={dark ? "#3c8a57" : "#a3d068"} strokeWidth="3" />
    </g>
  );
}
