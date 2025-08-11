import React, { useState, useEffect } from 'react';
import { AlarmClock, Plus, Trash2, Volume2 } from 'lucide-react';
import { useCurrentTime } from '../hooks/useCurrentTime';

interface Alarm {
  id: string;
  time: string;
  label: string;
  enabled: boolean;
  days: string[];
}

const AlarmSystem: React.FC = () => {
  const currentTime = useCurrentTime();
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [newAlarmTime, setNewAlarmTime] = useState('');
  const [newAlarmLabel, setNewAlarmLabel] = useState('');
  const [activeAlarm, setActiveAlarm] = useState<string | null>(null);

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const addAlarm = () => {
    if (!newAlarmTime) return;

    const alarm: Alarm = {
      id: Date.now().toString(),
      time: newAlarmTime,
      label: newAlarmLabel || 'Alarm',
      enabled: true,
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    };

    setAlarms([...alarms, alarm]);
    setNewAlarmTime('');
    setNewAlarmLabel('');
  };

  const deleteAlarm = (id: string) => {
    setAlarms(alarms.filter(alarm => alarm.id !== id));
  };

  const toggleAlarm = (id: string) => {
    setAlarms(alarms.map(alarm =>
      alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm
    ));
  };

  const updateAlarmDays = (id: string, day: string) => {
    setAlarms(alarms.map(alarm => {
      if (alarm.id === id) {
        const days = alarm.days.includes(day)
          ? alarm.days.filter(d => d !== day)
          : [...alarm.days, day];
        return { ...alarm, days };
      }
      return alarm;
    }));
  };

  useEffect(() => {
    const checkAlarms = () => {
      const currentTimeString = currentTime.toTimeString().slice(0, 5);
      const currentDay = daysOfWeek[currentTime.getDay() === 0 ? 6 : currentTime.getDay() - 1];

      alarms.forEach(alarm => {
        if (
          alarm.enabled &&
          alarm.time === currentTimeString &&
          alarm.days.includes(currentDay) &&
          activeAlarm !== alarm.id
        ) {
          setActiveAlarm(alarm.id);
          // Create audio context for alarm sound
          const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
          oscillator.type = 'sine';
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
          
          oscillator.start();
          
          setTimeout(() => {
            oscillator.stop();
            setActiveAlarm(null);
          }, 5000);
        }
      });
    };

    checkAlarms();
  }, [currentTime, alarms, activeAlarm]);

  return (
    <div className="backdrop-blur-md bg-white/10 rounded-2xl p-8 border border-white/20 shadow-2xl max-w-4xl mx-auto">
      <div className="flex items-center justify-center mb-8">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <AlarmClock size={32} />
          Alarm System
        </h2>
      </div>

      {/* Add New Alarm */}
      <div className="bg-white/10 rounded-xl p-6 mb-8">
        <h3 className="text-xl font-semibold text-white mb-4">Add New Alarm</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-white/80 mb-2">Time</label>
            <input
              type="time"
              value={newAlarmTime}
              onChange={(e) => setNewAlarmTime(e.target.value)}
              className="w-full bg-white/20 text-white rounded-lg px-4 py-2 border border-white/30 focus:border-white/50 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-white/80 mb-2">Label</label>
            <input
              type="text"
              value={newAlarmLabel}
              onChange={(e) => setNewAlarmLabel(e.target.value)}
              placeholder="Wake up"
              className="w-full bg-white/20 text-white rounded-lg px-4 py-2 border border-white/30 focus:border-white/50 focus:outline-none placeholder-white/50"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={addAlarm}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 flex items-center justify-center gap-2 transition-colors duration-200"
            >
              <Plus size={20} />
              Add Alarm
            </button>
          </div>
        </div>
      </div>

      {/* Current Time Display */}
      <div className="text-center mb-8">
        <div className="text-4xl font-mono text-white font-bold">
          {currentTime.toTimeString().slice(0, 8)}
        </div>
        <div className="text-white/80">
          {currentTime.toLocaleDateString('en-US', { 
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
      </div>

      {/* Active Alarm Notification */}
      {activeAlarm && (
        <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6 flex items-center gap-3">
          <Volume2 size={24} className="text-red-400 animate-pulse" />
          <div className="text-white">
            <div className="font-semibold">Alarm Ringing!</div>
            <div className="text-red-200">
              {alarms.find(a => a.id === activeAlarm)?.label}
            </div>
          </div>
        </div>
      )}

      {/* Alarms List */}
      <div className="space-y-4">
        {alarms.map((alarm) => (
          <div
            key={alarm.id}
            className={`bg-white/10 rounded-xl p-6 border transition-all duration-200 ${
              alarm.enabled ? 'border-white/30' : 'border-white/10 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-3xl font-mono font-bold text-white">
                  {alarm.time}
                </div>
                <div className="text-white/80">{alarm.label}</div>
              </div>
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={alarm.enabled}
                    onChange={() => toggleAlarm(alarm.id)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
                <button
                  onClick={() => deleteAlarm(alarm.id)}
                  className="text-red-400 hover:text-red-300 transition-colors duration-200"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {daysOfWeek.map((day) => (
                <button
                  key={day}
                  onClick={() => updateAlarmDays(alarm.id, day)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    alarm.days.includes(day)
                      ? 'bg-blue-600 text-white'
                      : 'bg-white/20 text-white/70 hover:bg-white/30'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        ))}

        {alarms.length === 0 && (
          <div className="text-center py-12 text-white/60">
            <AlarmClock size={48} className="mx-auto mb-4 opacity-50" />
            <p>No alarms set. Add your first alarm above!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlarmSystem;