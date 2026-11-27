"use client";

import { geoAlbersUsa, geoPath } from "d3-geo";
import { feature, mesh, neighbors } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";
import usAtlas from "us-atlas/states-albers-10m.json";
import { STATE_BY_NAME } from "@/data/states";

type Props = { name: string };

const topo = usAtlas as unknown as Topology<{
  states: GeometryCollection<Props>;
  nation: GeometryCollection;
}>;

const path = geoPath();
// us-atlas 的 albers 版本已預先投影到 975×610，城市座標用同一組參數投影
const projection = geoAlbersUsa().scale(1300).translate([487.5, 305]);

const PASTELS = ["#FFD6E0", "#FFF1B8", "#C9F2D9", "#CDE7FF", "#E5D9FF", "#FFE0C7"];

const statesFC = feature(topo, topo.objects.states) as FeatureCollection<
  Geometry,
  Props
>;

// 貪婪著色：讓相鄰的州不會是同一個顏色
const adjacency = neighbors(topo.objects.states.geometries);
const colorIdx: number[] = [];
statesFC.features.forEach((_, i) => {
  const used = new Set(adjacency[i].map((j) => colorIdx[j]));
  let c = (i * 7) % PASTELS.length;
  while (used.has(c)) c = (c + 1) % PASTELS.length;
  colorIdx[i] = c;
});

export const MAP_STATES = statesFC.features
  .map((f: Feature<Geometry, Props>, i) => ({
    name: f.properties.name,
    d: path(f) ?? "",
    centroid: path.centroid(f),
    color: PASTELS[colorIdx[i]],
  }))
  .filter((s) => s.name !== "District of Columbia");

const borders = path(mesh(topo, topo.objects.states, (a, b) => a !== b)) ?? "";
const nationOutline = path(feature(topo, topo.objects.nation)) ?? "";

// 太小不好點的州，在海上加一顆可以點的小泡泡
const BUBBLES: Record<string, [number, number]> = {
  "Rhode Island": [975, 200],
  Connecticut: [975, 240],
  "New Jersey": [975, 280],
  Delaware: [975, 320],
  Maryland: [975, 360],
};
const BUBBLE_R = 16;

export function projectCity(lon: number, lat: number): [number, number] | null {
  return projection([lon, lat]);
}

// 背誦地圖：形心不在州中間、或空間不夠的州，手動調整州名位置
const LABEL_POS: Record<string, [number, number]> = {
  Florida: [800, 548],
  Michigan: [688, 182],
  Tennessee: [705, 374],
  Ohio: [716, 230],
  Virginia: [812, 302],
};
// 東北角太擠的州，州名拉到旁邊並畫一條虛線
const CALLOUTS: Record<string, [number, number]> = {
  Vermont: [855, 100],
  "New Hampshire": [966, 122],
  Massachusetts: [966, 147],
};
const SMALL_LABEL = new Set(["West Virginia", "Vermont", "New Hampshire", "Massachusetts"]);

// 地圖上空間有限，州名去掉最後的「州」字
function shortName(name: string) {
  return (STATE_BY_NAME[name]?.zh ?? name).replace(/州$/, "");
}

export type StateStatus ="correct" | "wrong" | "answer" | "selected";
export type CityMark = { x: number; y: number; emoji: string; label: string; labelLeft?: boolean };

export default function UsMap({
  statuses,
  disabled,
  onSelect,
  pin,
  labelState,
  study = false,
  cityMarks,
  className = "w-full h-auto",
}: {
  className?: string;
  statuses: Record<string, StateStatus>;
  disabled: boolean;
  onSelect: (name: string) => void;
  pin?: CityMark | null;
  labelState?: string | null;
  /** 背誦模式：在地圖上直接標出所有州名 */
  study?: boolean;
  cityMarks?: CityMark[];
}) {
  const fillFor = (name: string, base: string) => {
    const s = statuses[name];
    if (s === "correct" || s === "answer") return "#7EE0A8";
    if (s === "wrong") return "#FF9AA2";
    if (s === "selected") return "#FF9EC0";
    return base;
  };
  const reveal = disabled || study;

  const labelInfo = labelState
    ? MAP_STATES.find((s) => s.name === labelState)
    : null;
  const labelPos = labelInfo
    ? (BUBBLES[labelInfo.name] ?? labelInfo.centroid)
    : null;
  const labelW = labelInfo ? (STATE_BY_NAME[labelInfo.name]?.zh.length ?? 4) * 15 + 26 : 0;

  return (
    <svg
      viewBox="-62 -10 1112 630"
      className={`${className} select-none`}
      role="img"
      aria-label="美國地圖"
    >
      <defs>
        <filter id="map-shadow" x="-5%" y="-5%" width="110%" height="115%">
          <feDropShadow dx="0" dy="6" stdDeviation="0" floodColor="#B9A6E8" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* 國界底部的厚厚陰影，讓地圖像一塊貼紙 */}
      <path d={nationOutline} fill="#fff" stroke="#fff" strokeWidth={14} strokeLinejoin="round" filter="url(#map-shadow)" />

      <g>
        {MAP_STATES.map((s) => {
          const status = statuses[s.name];
          return (
            <path
              key={s.name}
              d={s.d}
              fill={fillFor(s.name, s.color)}
              className={[
                "state-shape",
                disabled ? "" : "is-clickable",
                status === "wrong" ? "is-wrong" : "",
                status === "answer" || status === "correct" ? "is-answer" : "",
              ].join(" ")}
              onClick={() => !disabled && onSelect(s.name)}
            >
              <title>
                {reveal ? `${STATE_BY_NAME[s.name]?.zh} ${s.name}` : "這是哪一州呢？"}
              </title>
            </path>
          );
        })}
      </g>

      <path d={borders} fill="none" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" pointerEvents="none" />
      <path d={nationOutline} fill="none" stroke="#8B7BB8" strokeWidth={2} strokeLinejoin="round" pointerEvents="none" />

      {/* 小州泡泡 */}
      {Object.entries(BUBBLES).map(([name, [x, y]]) => {
        const st = MAP_STATES.find((m) => m.name === name);
        if (!st) return null;
        const [cx, cy] = st.centroid;
        return (
          <g key={name} className={disabled ? "" : "is-clickable bubble"} onClick={() => !disabled && onSelect(name)}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="#B9A6E8" strokeWidth={1.4} strokeDasharray="4 3" />
            <circle cx={cx} cy={cy} r={2.5} fill="#8B7BB8" />
            {/* 透明的大範圍點擊區，比泡泡本身更好點 */}
            <rect x={x - BUBBLE_R - 4} y={y - 19} width={study ? 90 : BUBBLE_R * 2 + 8} height={38} fill="transparent" />
            <circle cx={x} cy={y} r={BUBBLE_R} fill={fillFor(name, st.color)} stroke="#8B7BB8" strokeWidth={2} />
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize={12.5} fill="#5B4B8A" fontWeight={700} pointerEvents="none">
              {reveal ? STATE_BY_NAME[name]?.abbr : "?"}
            </text>
            {study && (
              <text x={x + BUBBLE_R + 5} y={y + 4.5} fontSize={13} fontWeight={700} className="map-label" pointerEvents="none">
                {shortName(name)}
              </text>
            )}
          </g>
        );
      })}

      {/* 背誦模式的州名 */}
      {study && (
        <g pointerEvents="none" className={cityMarks ? "labels-dim" : ""}>
          {MAP_STATES.filter((s) => !BUBBLES[s.name]).map((s) => {
            const callout = CALLOUTS[s.name];
            const [x, y] = callout ?? LABEL_POS[s.name] ?? s.centroid;
            return (
              <g key={s.name}>
                {callout && (
                  <line
                    x1={s.centroid[0]}
                    y1={s.centroid[1]}
                    x2={x}
                    y2={y}
                    stroke="#B9A6E8"
                    strokeWidth={1.2}
                    strokeDasharray="3 3"
                  />
                )}
                <text
                  x={x}
                  y={y + 4}
                  textAnchor="middle"
                  fontSize={SMALL_LABEL.has(s.name) ? 10 : 13}
                  fontWeight={700}
                  className="map-label"
                >
                  {shortName(s.name)}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* 背誦模式的城市 */}
      {cityMarks && (
        <g pointerEvents="none">
          {cityMarks.map((c) => (
            <g key={c.label}>
              <circle cx={c.x} cy={c.y} r={4} fill="#FF5C8A" stroke="#fff" strokeWidth={1.5} />
              <text
                x={c.labelLeft ? c.x - 7 : c.x + 7}
                y={c.y + 4.5}
                textAnchor={c.labelLeft ? "end" : "start"}
                fontSize={13}
                fontWeight={700}
                className="map-label city-label"
              >
                {c.label}
              </text>
            </g>
          ))}
        </g>
      )}

      {/* 答案標籤 */}
      {labelInfo && labelPos && (
        <g className="pop-in" style={{ transformOrigin: `${labelPos[0]}px ${labelPos[1]}px` }} pointerEvents="none">
          <rect
            x={labelPos[0] - labelW / 2}
            y={labelPos[1] - 44}
            width={labelW}
            height={28}
            rx={14}
            fill="#fff"
            stroke="#8B7BB8"
            strokeWidth={2}
          />
          <text x={labelPos[0]} y={labelPos[1] - 25} textAnchor="middle" fontSize={14} fontWeight={700} fill="#5B4B8A">
            {STATE_BY_NAME[labelInfo.name]?.zh}
          </text>
        </g>
      )}

      {/* 城市圖釘 */}
      {pin && (
        <g className="pin-drop" pointerEvents="none">
          <circle cx={pin.x} cy={pin.y} r={14} fill="#FF7AA8" opacity={0.25} className="pulse" style={{ transformOrigin: `${pin.x}px ${pin.y}px` }} />
          <circle cx={pin.x} cy={pin.y} r={6} fill="#FF5C8A" stroke="#fff" strokeWidth={2} />
          <text
            x={pin.x}
            y={pin.y + 28}
            textAnchor="middle"
            fontSize={18}
            fontWeight={700}
            fill="#5B4B8A"
            stroke="#fff"
            strokeWidth={4}
            paintOrder="stroke"
          >
            {pin.label}
          </text>
        </g>
      )}
    </svg>
  );
}
