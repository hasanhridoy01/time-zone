import React, { useState } from "react";
import { Globe } from "lucide-react";
import { useCurrentTime } from "../hooks/useCurrentTime";

const DigitalClock: React.FC = () => {
  const currentTime = useCurrentTime();
  const [selectedTimezone, setSelectedTimezone] = useState("bangladesh");

  const timezones = [
    { id: "bangladesh", name: "Bangladesh (Dhaka)", offset: 6 },
    { id: "local", name: "Local Time", offset: 0 },
    { id: "utc", name: "UTC", offset: 0 },
    { id: "est", name: "EST (New York)", offset: -5 },
    { id: "pst", name: "PST (Los Angeles)", offset: -8 },
    { id: "jst", name: "JST (Tokyo)", offset: 9 },
    { id: "cet", name: "CET (Paris)", offset: 1 },
  ];

  const getTimeForTimezone = (timezone: string) => {
    if (timezone === "local") return currentTime;
    if (timezone === "bangladesh") {
      const utc = new Date(
        currentTime.getTime() + currentTime.getTimezoneOffset() * 60000
      );
      return new Date(utc.getTime() + 6 * 3600000);
    }

    const tz = timezones.find((t) => t.id === timezone);
    if (!tz) return currentTime;

    if (timezone === "utc") {
      return new Date(
        currentTime.getTime() + currentTime.getTimezoneOffset() * 60000
      );
    }

    const utc = new Date(
      currentTime.getTime() + currentTime.getTimezoneOffset() * 60000
    );
    return new Date(utc.getTime() + tz.offset * 3600000);
  };

  const displayTime = getTimeForTimezone(selectedTimezone);
  const timeString = displayTime.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const dateString = displayTime.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="p-3 border shadow-2xl md:p-8 backdrop-blur-md bg-white/10 rounded-2xl border-white/20">
      <div className="flex flex-col gap-5 mb-5 md:flex-row md:items-center md:justify-between md:mb-6">
        {/* Title */}
        <h2 className="flex items-center gap-2 text-base font-bold text-white md:text-2xl">
          <Globe size={24} />
          Digital Clock
        </h2>

        {/* Timezone Selector */}
        <select
          value={selectedTimezone}
          onChange={(e) => setSelectedTimezone(e.target.value)}
          className="px-2 py-2 text-sm text-white border rounded-lg bg-white/20 border-white/30 focus:border-white/50 focus:outline-none md:text-base md:px-3"
        >
          {timezones.map((tz) => (
            <option
              key={tz.id}
              value={tz.id}
              className="text-sm bg-slate-800 md:text-base"
            >
              {tz.name}
            </option>
          ))}
        </select>
      </div>

      <div className="text-center">
        <div className="mb-4 font-mono text-4xl font-bold tracking-wider text-white md:text-6xl">
          {timeString}
        </div>
        <div className="text-lg font-medium md:text-xl text-white/80">{dateString}</div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-8 text-center md:gap-4">
        <div className="p-3 rounded-lg bg-white/10">
          <div className="text-sm font-bold text-blue-400 md:text-2xl">
            {displayTime.getHours().toString().padStart(2, "0")}
          </div>
          <div className="text-sm text-white/70">Hours</div>
        </div>
        <div className="p-3 rounded-lg bg-white/10">
          <div className="text-sm font-bold text-purple-400 md:text-2xl">
            {displayTime.getMinutes().toString().padStart(2, "0")}
          </div>
          <div className="text-sm text-white/70">Minutes</div>
        </div>
        <div className="p-3 rounded-lg bg-white/10">
          <div className="text-sm font-bold text-green-400 md:text-2xl">
            {displayTime.getSeconds().toString().padStart(2, "0")}
          </div>
          <div className="text-sm text-white/70">Seconds</div>
        </div>
      </div>
    </div>
  );
};

export default DigitalClock;
