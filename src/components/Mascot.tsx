export type Mood = "idle" | "happy" | "sad" | "think" | "party";

// 吉祥物「小白頭」：一隻圓滾滾的白頭鷹寶寶
export default function Mascot({ mood, size = 96 }: { mood: Mood; size?: number }) {
  const eyes =
    mood === "happy" || mood === "party" ? (
      <>
        <path d="M34 50 q6 -7 12 0" stroke="#3B2F5C" strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <path d="M54 50 q6 -7 12 0" stroke="#3B2F5C" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      </>
    ) : mood === "sad" ? (
      <>
        <path d="M34 47 l12 -4" stroke="#3B2F5C" strokeWidth={3.5} strokeLinecap="round" />
        <path d="M66 47 l-12 -4" stroke="#3B2F5C" strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={40} cy={55} r={3.2} fill="#3B2F5C" />
        <circle cx={60} cy={55} r={3.2} fill="#3B2F5C" />
        <path d="M37 60 q-2 6 1 9 q3 -3 -1 -9" fill="#8CD3FF" />
      </>
    ) : (
      <>
        <circle cx={40} cy={50} r={mood === "think" ? 4 : 4.5} fill="#3B2F5C" />
        <circle cx={60} cy={50} r={mood === "think" ? 4 : 4.5} fill="#3B2F5C" />
        <circle cx={41.5} cy={48.5} r={1.5} fill="#fff" />
        <circle cx={61.5} cy={48.5} r={1.5} fill="#fff" />
      </>
    );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={mood === "party" || mood === "happy" ? "bounce" : mood === "sad" ? "wobble" : "float"}
      aria-hidden
    >
      {/* 身體 */}
      <ellipse cx={50} cy={92} rx={26} ry={5} fill="#000" opacity={0.08} />
      <path d="M18 62 q-8 -4 -10 -14 q10 2 14 8 Z" fill="#9C6B4E" />
      <path d="M82 62 q8 -4 10 -14 q-10 2 -14 8 Z" fill="#9C6B4E" />
      <ellipse cx={50} cy={62} rx={33} ry={28} fill="#A9785A" />
      <ellipse cx={50} cy={70} rx={20} ry={16} fill="#E8C9A8" />
      {/* 白色頭 */}
      <circle cx={50} cy={46} r={26} fill="#fff" stroke="#EDE7F6" strokeWidth={2} />
      <path d="M38 22 q4 -8 8 -2 q2 -8 7 -1 q5 -6 6 3" fill="#fff" stroke="#EDE7F6" strokeWidth={2} />
      {eyes}
      {/* 腮紅 */}
      <ellipse cx={31} cy={60} rx={5} ry={3} fill="#FFB3C7" opacity={0.8} />
      <ellipse cx={69} cy={60} rx={5} ry={3} fill="#FFB3C7" opacity={0.8} />
      {/* 嘴 */}
      {mood === "sad" ? (
        <path d="M44 66 q6 -4 12 0 l-6 6 Z" fill="#FFC23D" stroke="#E5A100" strokeWidth={1.5} strokeLinejoin="round" />
      ) : (
        <path d="M43 59 q7 -3 14 0 q-2 8 -7 10 q-5 -2 -7 -10 Z" fill="#FFC23D" stroke="#E5A100" strokeWidth={1.5} strokeLinejoin="round" />
      )}
      {mood === "think" && (
        <text x={78} y={26} fontSize={18}>
          ?
        </text>
      )}
      {mood === "party" && (
        <g>
          <path d="M50 4 l-10 18 h20 Z" fill="#FF8FB1" stroke="#fff" strokeWidth={1.5} />
          <circle cx={50} cy={4} r={3} fill="#FFE066" />
        </g>
      )}
    </svg>
  );
}
