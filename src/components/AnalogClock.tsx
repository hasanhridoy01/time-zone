import React from "react";
import { Clock } from "lucide-react";
import { useCurrentTime } from "../hooks/useCurrentTime";

const AnalogClock: React.FC = () => {
  const currentTime = useCurrentTime();

  const hours = currentTime.getHours() % 12;
  const minutes = currentTime.getMinutes();
  const seconds = currentTime.getSeconds();

  const hourAngle = hours * 30 + minutes * 0.5;
  const minuteAngle = minutes * 6;
  const secondAngle = seconds * 6;

  const hourMarkers = Array.from({ length: 12 }, (_, i) => i + 1);
  const minuteMarkers = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div className="p-3 border shadow-2xl md:p-8 backdrop-blur-md bg-white/10 rounded-2xl border-white/20">
      <div className="flex items-center justify-center mb-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-white md:text-2xl">
          <Clock size={24} />
          Analog Clock
        </h2>
      </div>

      <div className="flex justify-center">
        <div className="relative md:w-80 w-50 md:h-80 h-50">
          <svg
            width="320"
            height="320"
            viewBox="0 0 320 320"
            className="drop-shadow-2xl"
          >
            {/* Clock face */}
            <circle
              cx="160"
              cy="160"
              r="150"
              fill="rgba(255, 255, 255, 0.1)"
              stroke="rgba(255, 255, 255, 0.3)"
              strokeWidth="2"
            />

            {/* Hour markers */}
            {hourMarkers.map((hour) => {
              const angle = hour * 30 - 90;
              const x1 = 160 + 130 * Math.cos((angle * Math.PI) / 180);
              const y1 = 160 + 130 * Math.sin((angle * Math.PI) / 180);
              const x2 = 160 + 120 * Math.cos((angle * Math.PI) / 180);
              const y2 = 160 + 120 * Math.sin((angle * Math.PI) / 180);

              return (
                <g key={hour}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="white"
                    strokeWidth="3"
                  />
                  <text
                    x={160 + 110 * Math.cos((angle * Math.PI) / 180)}
                    y={160 + 110 * Math.sin((angle * Math.PI) / 180) + 6}
                    fill="white"
                    textAnchor="middle"
                    fontSize="18"
                    fontWeight="bold"
                  >
                    {hour}
                  </text>
                </g>
              );
            })}

            {/* Minute markers */}
            {minuteMarkers.map((minute) => {
              if (minute % 5 !== 0) {
                const angle = minute * 6 - 90;
                const x1 = 160 + 140 * Math.cos((angle * Math.PI) / 180);
                const y1 = 160 + 140 * Math.sin((angle * Math.PI) / 180);
                const x2 = 160 + 135 * Math.cos((angle * Math.PI) / 180);
                const y2 = 160 + 135 * Math.sin((angle * Math.PI) / 180);

                return (
                  <line
                    key={minute}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(255, 255, 255, 0.5)"
                    strokeWidth="1"
                  />
                );
              }
              return null;
            })}

            {/* Hour hand */}
            <line
              x1="160"
              y1="160"
              x2={160 + 70 * Math.cos(((hourAngle - 90) * Math.PI) / 180)}
              y2={160 + 70 * Math.sin(((hourAngle - 90) * Math.PI) / 180)}
              stroke="#3B82F6"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Minute hand */}
            <line
              x1="160"
              y1="160"
              x2={160 + 100 * Math.cos(((minuteAngle - 90) * Math.PI) / 180)}
              y2={160 + 100 * Math.sin(((minuteAngle - 90) * Math.PI) / 180)}
              stroke="#8B5CF6"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Second hand */}
            <line
              x1="160"
              y1="160"
              x2={160 + 120 * Math.cos(((secondAngle - 90) * Math.PI) / 180)}
              y2={160 + 120 * Math.sin(((secondAngle - 90) * Math.PI) / 180)}
              stroke="#EF4444"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Center dot */}
            <circle cx="160" cy="160" r="8" fill="white" />
          </svg>
        </div>
      </div>

      <div className="mt-6 text-center">
        <div className="font-mono text-2xl text-white">
          {currentTime.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};

export default AnalogClock;
