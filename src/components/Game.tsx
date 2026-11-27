"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import UsMap, { projectCity, type StateStatus } from "./UsMap";
import Mascot, { type Mood } from "./Mascot";
import StudyMap from "./StudyMap";
import { STATES, STATE_BY_NAME, type StateInfo } from "@/data/states";
import { CITIES, type CityInfo } from "@/data/cities";

type Mode = "state" | "city" | "mix";
type Question =
  | { type: "state"; state: StateInfo }
  | { type: "city"; city: CityInfo };
type Record_ = { q: Question; correct: boolean; clicked: string };

const ROUND_SIZE = 10;

const MODES: { id: Mode; emoji: string; title: string; desc: string; color: string }[] = [
  { id: "state", emoji: "🗺️", title: "找找州在哪", desc: "看州名，點出它的位置", color: "bg-[#FFD6E0]" },
  { id: "city", emoji: "🏙️", title: "城市在哪州", desc: "看城市，點出它所在的州", color: "bg-[#CDE7FF]" },
  { id: "mix", emoji: "🎲", title: "綜合大挑戰", desc: "州和城市隨機混著出", color: "bg-[#FFF1B8]" },
];

const CHEERS = ["答對了！好棒棒 ✨", "太厲害了吧！🎉", "完全正確！💯", "你是地圖小達人！🌟", "賓果！🥳"];
const OOPS = ["差一點點～ 🥺", "沒關係，記起來就好！💪", "哎呀，下次一定行！🍀"];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildRound(mode: Mode): Question[] {
  const states = shuffle(STATES).map((s) => ({ type: "state", state: s }) as Question);
  const cities = shuffle(CITIES).map((c) => ({ type: "city", city: c }) as Question);
  if (mode === "state") return states.slice(0, ROUND_SIZE);
  if (mode === "city") return cities.slice(0, ROUND_SIZE);
  return shuffle([...states.slice(0, ROUND_SIZE / 2), ...cities.slice(0, ROUND_SIZE / 2)]);
}

function answerOf(q: Question) {
  return q.type === "state" ? q.state.name : q.city.state;
}

// 小小音效（用 Web Audio 合成，不需要音檔）
function useSfx(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  return useCallback(
    (kind: "good" | "bad" | "tap") => {
      if (!enabled) return;
      try {
        ctxRef.current ??= new AudioContext();
        const ctx = ctxRef.current;
        const notes =
          kind === "good" ? [660, 880, 1175] : kind === "bad" ? [330, 247] : [520];
        notes.forEach((f, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = kind === "bad" ? "triangle" : "sine";
          osc.frequency.value = f;
          const t = ctx.currentTime + i * 0.1;
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
          osc.connect(gain).connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.25);
        });
      } catch {
        /* 瀏覽器不支援就算了 */
      }
    },
    [enabled],
  );
}

// 每次答對用新的 key 重新掛載，動畫結束後自動透明
function Confetti() {
  const [pieces] = useState(() => {
    const emojis = ["⭐", "💖", "✨", "🌸", "🎈", "💛"];
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: 30 + Math.random() * 40,
      delay: Math.random() * 0.15,
      emoji: pick(emojis),
      dx: (Math.random() - 0.5) * 300,
    }));
  });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti absolute text-2xl"
          style={
            {
              left: `${p.left}%`,
              top: "45%",
              animationDelay: `${p.delay}s`,
              "--dx": `${p.dx}px`,
            } as React.CSSProperties
          }
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}

export default function Game() {
  const [phase, setPhase] = useState<"menu" | "study" | "playing" | "result">("menu");
  const [mode, setMode] = useState<Mode>("state");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [history, setHistory] = useState<Record_[]>([]);
  const [answered, setAnswered] = useState<Record_ | null>(null);
  const [hint, setHint] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [burst, setBurst] = useState(0);
  const [message, setMessage] = useState("");
  const [sound, setSound] = useState(true);
  const sfx = useSfx(sound);

  const q = questions[idx];
  const score = history.filter((h) => h.correct).length;

  // 從選單選模式 → 先到背誦地圖
  const openStudy = (m: Mode) => {
    sfx("tap");
    setMode(m);
    setPhase("study");
  };

  const start = (m: Mode) => {
    sfx("tap");
    setMode(m);
    setQuestions(buildRound(m));
    setIdx(0);
    setHistory([]);
    setAnswered(null);
    setHint(false);
    setStreak(0);
    setBestStreak(0);
    setMessage("");
    setPhase("playing");
  };

  const select = (name: string) => {
    if (!q || answered) return;
    const correct = name === answerOf(q);
    const rec = { q, correct, clicked: name };
    setAnswered(rec);
    setHistory((h) => [...h, rec]);
    if (correct) {
      sfx("good");
      setBurst((b) => b + 1);
      const n = streak + 1;
      setStreak(n);
      setBestStreak((b) => Math.max(b, n));
      setMessage(pick(CHEERS));
    } else {
      sfx("bad");
      setStreak(0);
      const clicked = STATE_BY_NAME[name]?.zh ?? name;
      setMessage(`${pick(OOPS)} 你點的是${clicked}`);
    }
  };

  const next = () => {
    sfx("tap");
    if (idx + 1 >= questions.length) {
      setPhase("result");
      return;
    }
    setIdx((i) => i + 1);
    setAnswered(null);
    setHint(false);
    setMessage("");
  };

  // 按 Enter / 空白鍵 進下一題
  useEffect(() => {
    if (phase !== "playing" || !answered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const compact = phase === "playing" || phase === "study";
  const mood: Mood =answered ? (answered.correct ? (streak >= 3 ? "party" : "happy") : "sad") : hint ? "think" : "idle";

  return (
    <div
      className={`relative mx-auto flex w-full flex-col px-4 ${
        compact ? "h-dvh max-w-7xl py-2" : "max-w-5xl flex-1 py-6 sm:py-10"
      }`}
    >
      {compact ? (
        // 遊戲中：標題、進度、分數、音效擠成同一列，把空間留給地圖
        <header className="mb-2 flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2">
          <button
            onClick={() => setPhase("menu")}
            className="flex items-center gap-1.5 text-left"
            aria-label="回到首頁"
            title="回到首頁"
          >
            <span className="text-2xl">🦅</span>
            <span className="text-lg font-extrabold tracking-wide text-[#5B4B8A]">美國地圖大冒險</span>
          </button>
          <div className="order-last flex w-full justify-center gap-1.5 md:order-none md:w-auto md:flex-1">
            {phase === "playing" && questions.map((_, i) => {
              const h = history[i];
              return (
                <span
                  key={i}
                  className={`grid h-6 w-6 place-items-center rounded-full text-xs transition-all ${
                    h ? (h.correct ? "bg-[#7EE0A8]" : "bg-[#FF9AA2]") : i === idx ? "scale-110 bg-white ring-2 ring-[#B9A6E8]" : "bg-white/70"
                  }`}
                >
                  {h ? (h.correct ? "⭐" : "💧") : i + 1}
                </span>
              );
            })}
          </div>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            {phase === "study" && (
              <button onClick={() => setPhase("menu")} className="chip py-1">
                ← 換模式
              </button>
            )}
            {phase === "playing" && streak >= 2 && <span className="chip pop-in py-1">🔥 連續 {streak}</span>}
            {phase === "playing" && <span className="chip py-1">⭐ {score}</span>}
            <button
              onClick={() => setSound((s) => !s)}
              className="chip py-1"
              aria-label={sound ? "關閉音效" : "開啟音效"}
            >
              {sound ? "🔊" : "🔇"}
            </button>
          </div>
        </header>
      ) : (
        <header className="mb-6 flex items-center justify-between gap-3">
          <button
            onClick={() => setPhase("menu")}
            className="flex items-center gap-2 text-left"
            aria-label="回到首頁"
          >
            <span className="text-3xl sm:text-4xl">🦅</span>
            <span>
              <span className="block text-xl font-extrabold tracking-wide text-[#5B4B8A] sm:text-2xl">美國地圖大冒險</span>
              <span className="block text-xs text-[#9A8CC2] sm:text-sm">和小白頭一起認識美國的州和城市</span>
            </span>
          </button>
          <button
            onClick={() => setSound((s) => !s)}
            className="chip"
            aria-label={sound ? "關閉音效" : "開啟音效"}
          >
            {sound ? "🔊" : "🔇"}
          </button>
        </header>
      )}

      {phase === "menu" && (
        <section className="card flex flex-col items-center gap-6 p-6 text-center sm:p-10">
          <Mascot mood="happy" size={130} />
          <div>
            <h1 className="text-2xl font-extrabold text-[#5B4B8A] sm:text-3xl">嗨！我是小白頭 👋</h1>
            <p className="mt-2 text-[#7D6FA8]">每回合 {ROUND_SIZE} 題，選好模式後會先給你看地圖背一背喔！</p>
          </div>
          <div className="grid w-full gap-4 sm:grid-cols-3">
            {MODES.map((m) => (
              <button key={m.id} onClick={() => openStudy(m.id)} className={`mode-btn ${m.color}`}>
                <span className="text-4xl">{m.emoji}</span>
                <span className="text-lg font-extrabold text-[#5B4B8A]">{m.title}</span>
                <span className="text-sm text-[#7D6FA8]">{m.desc}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {phase === "study" && (
        <StudyMap
          modeTitle={MODES.find((m) => m.id === mode)!.title}
          withCities={mode !== "state"}
          onStart={() => start(mode)}
        />
      )}

      {phase === "playing" && q && (
        <section className="flex min-h-0 flex-1 flex-col gap-2 sm:gap-3">

          {/* 題目 */}
          {/* 精簡成一列：吉祥物、題目（兩行）、按鈕 */}
          <div className="card flex shrink-0 flex-wrap items-center gap-2 px-3 py-2 sm:flex-nowrap sm:gap-3">
            <div className="hidden sm:block">
              <Mascot mood={mood} size={44} />
            </div>
            <div className="min-w-0 flex-1 leading-snug">
              {/* 第一行：題號 + 題目 */}
              <p className="text-lg font-extrabold text-[#5B4B8A] sm:truncate sm:text-xl">
                <span className="block text-xs font-bold text-[#9A8CC2] sm:mr-2 sm:inline sm:align-middle">
                  第 {idx + 1} 題・{q.type === "state" ? "點出這個州" : "這個城市在哪一州？"}
                </span>
                {q.type === "state" ? q.state.zh : `${q.city.emoji} ${q.city.zh}`}
                <span className="ml-2 text-sm font-bold text-[#B09FD8]">
                  {q.type === "state" ? q.state.name : q.city.name}
                </span>
              </p>
              {/* 第二行：作答前是提示，作答後是結果 + 小知識 */}
              {answered ? (
                <p className="pop-in text-sm text-[#6B5C99] sm:line-clamp-2" key={idx}>
                  <b className={answered.correct ? "text-[#2FA36B]" : "text-[#E5677A]"}>{message}</b>
                  <span className="mx-1.5 text-[#D9CAF7]">|</span>
                  {q.type === "state" ? (
                    <>
                      📌 <b>{q.state.zh}</b>（{q.state.abbr}）在{q.state.region}，暱稱「{q.state.nickname}」
                    </>
                  ) : (
                    <>
                      📌 <b>{q.city.zh}</b>在<b>{STATE_BY_NAME[q.city.state].zh}</b>。{q.city.fact}
                    </>
                  )}
                </p>
              ) : hint ? (
                <p className="pop-in truncate text-sm text-[#E58BAE]">
                  💡 在美國的「{STATE_BY_NAME[answerOf(q)].region}」，州名開頭是「{STATE_BY_NAME[answerOf(q)].zh[0]}」
                </p>
              ) : (
                <p className="truncate text-sm text-[#9A8CC2]">在地圖上點出答案吧！</p>
              )}
            </div>
            <div className="flex w-full shrink-0 justify-end sm:w-auto">
              {answered ? (
                <button onClick={next} className="btn-primary pop-in w-full px-4 py-1.5 text-base sm:w-auto">
                  {idx + 1 >= questions.length ? "看結果 🏆" : "下一題 →"}
                </button>
              ) : (
                !hint && (
                  <button onClick={() => { sfx("tap"); setHint(true); }} className="chip py-1">
                    💡 提示
                  </button>
                )
              )}
            </div>
          </div>

          {/* 地圖 */}
          <div className="card relative flex min-h-0 flex-1 items-center justify-center p-1 sm:p-2">
            <UsMap
              className="h-full w-full"
              statuses={
                answered
                  ? ({
                      ...(answered.correct ? {} : { [answered.clicked]: "wrong" }),
                      [answerOf(q)]: answered.correct ? "correct" : "answer",
                    } as Record<string, StateStatus>)
                  : {}
              }
              disabled={!!answered}
              onSelect={select}
              labelState={answered && q.type === "state" ? answerOf(q) : null}
              pin={
                answered && q.type === "city"
                  ? (() => {
                      const p = projectCity(q.city.lon, q.city.lat);
                      return p ? { x: p[0], y: p[1], emoji: q.city.emoji, label: `${q.city.zh}・${STATE_BY_NAME[q.city.state].zh}` } : null;
                    })()
                  : null
              }
            />
            {answered?.correct && <Confetti key={burst} />}
          </div>

        </section>
      )}

      {phase === "result" && (
        <section className="card flex flex-col items-center gap-5 p-6 text-center sm:p-10">
          <Mascot mood={score >= 7 ? "party" : score >= 4 ? "happy" : "sad"} size={130} />
          <div>
            <p className="text-[#9A8CC2]">這回合你答對了</p>
            <p className="text-5xl font-extrabold text-[#5B4B8A]">
              {score} <span className="text-2xl text-[#B09FD8]">/ {questions.length}</span>
            </p>
            <p className="mt-2 text-2xl">
              {Array.from({ length: 5 }, (_, i) => (i < Math.round((score / questions.length) * 5) ? "⭐" : "☆")).join("")}
            </p>
            <p className="mt-2 font-bold text-[#7D6FA8]">
              {score === questions.length
                ? "全對！你是美國地理大師！👑"
                : score >= 7
                  ? "超棒的！幾乎都難不倒你 🎉"
                  : score >= 4
                    ? "不錯喔！再玩一次會更厲害 💪"
                    : "慢慢來，多玩幾次就記住囉 🌱"}
            </p>
            {bestStreak >= 2 && <p className="mt-1 text-sm text-[#9A8CC2]">最高連對：🔥 {bestStreak}</p>}
          </div>

          {history.some((h) => !h.correct) && (
            <div className="w-full max-w-md rounded-3xl bg-[#FFF5F7] p-4 text-left">
              <p className="mb-2 font-bold text-[#E5677A]">📒 要記住的：</p>
              <ul className="space-y-1 text-sm text-[#6B5C99]">
                {history
                  .filter((h) => !h.correct)
                  .map((h, i) => (
                    <li key={i}>
                      {h.q.type === "state"
                        ? `${h.q.state.zh}（${h.q.state.name}）— 在${h.q.state.region}`
                        : `${h.q.city.emoji} ${h.q.city.zh} → ${STATE_BY_NAME[h.q.city.state].zh}`}
                    </li>
                  ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => start(mode)} className="btn-primary">
              再玩一次 🔁
            </button>
            <button onClick={() => setPhase("menu")} className="btn-secondary">
              換個模式
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
