"use client";

import { useState } from "react";
import UsMap, { projectCity, type CityMark, type StateStatus } from "./UsMap";
import Mascot from "./Mascot";
import { STATE_BY_NAME } from "@/data/states";
import { CITIES } from "@/data/cities";

// 名字往右放會壓到別的字的城市，改放左邊
const LABEL_LEFT = new Set(["Minneapolis", "Detroit", "Pittsburgh"]);

const CITY_MARKS: CityMark[] =CITIES.flatMap((c) => {
  const p = projectCity(c.lon, c.lat);
  return p ? [{ x: p[0], y: p[1], emoji: c.emoji, label: c.zh, labelLeft: LABEL_LEFT.has(c.name) }] : [];
});

// 開始遊戲前的背誦地圖：所有州名都標好，點州可以看詳細資料
export default function StudyMap({
  modeTitle,
  withCities,
  onStart,
}: {
  modeTitle: string;
  withCities: boolean;
  onStart: () => void;
}) {
  const [showStates, setShowStates] = useState(true);
  const [showCities, setShowCities] = useState(withCities);
  const [selected, setSelected] = useState<string | null>(null);

  const info = selected ? STATE_BY_NAME[selected] : null;
  const citiesIn = selected ? CITIES.filter((c) => c.state === selected) : [];

  return (
    <section className="flex min-h-0 flex-1 flex-col gap-2 sm:gap-3">
      {/* 精簡成一列：吉祥物、說明（兩行）、開關、開始按鈕 */}
      <div className="card flex shrink-0 flex-wrap items-center gap-2 px-3 py-2 sm:flex-nowrap sm:gap-3">
        <div className="hidden sm:block">
          <Mascot mood={info ? "happy" : "think"} size={44} />
        </div>
        <div className="min-w-0 flex-1 leading-snug">
          {info ? (
            <div className="pop-in" key={info.name}>
              <p className="truncate text-lg font-extrabold text-[#5B4B8A]">
                {info.zh}
                <span className="ml-2 text-sm font-bold text-[#B09FD8]">
                  {info.name}（{info.abbr}）
                </span>
              </p>
              <p className="truncate text-sm text-[#6B5C99]">
                📍 {info.region}・「{info.nickname}」
                {citiesIn.length > 0 && <>・{citiesIn.map((c) => `${c.emoji}${c.zh}`).join("、")}</>}
              </p>
            </div>
          ) : (
            <>
              <p className="truncate text-lg font-extrabold text-[#5B4B8A]">
                把州名記起來吧！📖
                <span className="ml-2 text-sm font-bold text-[#B09FD8]">{modeTitle}</span>
              </p>
              <p className="truncate text-sm text-[#6B5C99]">點地圖上的州，可以看英文名、暱稱和城市</p>
            </>
          )}
        </div>
        <div className="flex w-full shrink-0 items-center justify-end gap-2 sm:w-auto">
          <button
            onClick={() => setShowStates((v) => !v)}
            className={`chip py-1 ${showStates ? "bg-[#F6F0FF]" : "opacity-60"}`}
            aria-pressed={showStates}
          >
            {showStates ? "✅" : "⬜"} 州名
          </button>
          <button
            onClick={() => setShowCities((v) => !v)}
            className={`chip py-1 ${showCities ? "bg-[#F6F0FF]" : "opacity-60"}`}
            aria-pressed={showCities}
          >
            {showCities ? "✅" : "⬜"} 城市
          </button>
          <button onClick={onStart} className="btn-primary px-4 py-1.5 text-base">
            開始！🚀
          </button>
        </div>
      </div>

      <div className="card relative flex min-h-0 flex-1 items-center justify-center p-1 sm:p-2">
        <UsMap
          className="h-full w-full"
          study={showStates}
          cityMarks={showCities ? CITY_MARKS : undefined}
          statuses={selected ? ({ [selected]: "selected" } as Record<string, StateStatus>) : {}}
          disabled={false}
          onSelect={(name) => setSelected((cur) => (cur === name ? null : name))}
        />
      </div>
    </section>
  );
}
