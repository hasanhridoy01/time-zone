import React, { useState } from "react";
import {
  Clock,
  Calculator,
  MessageCircle,
  AlarmClock,
  Menu,
  X,
} from "lucide-react";
import DigitalClock from "./components/DigitalClock";
import AnalogClock from "./components/AnalogClock";
import AlarmSystem from "./components/AlarmSystem";
import CalculatorApp from "./components/Calculator";
import ChatApp from "./components/Chat";

function App() {
  const [activeTab, setActiveTab] = useState("clock");
  const [menuOpen, setMenuOpen] = useState(false);

  const tabs = [
    { id: "clock", label: "Clock", icon: Clock },
    { id: "alarm", label: "Alarm", icon: AlarmClock },
    { id: "calculator", label: "Calculator", icon: Calculator },
    { id: "chat", label: "Chat", icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="p-4 border-b backdrop-blur-md bg-white/10 border-white/20">
        <div className="flex items-center justify-end max-w-6xl mx-auto md:justify-center">
          {/* Desktop Menu */}
          <div className="hidden space-x-1 sm:flex">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-white/20 text-white shadow-lg"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <IconComponent size={20} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="text-white sm:hidden focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Items */}
        {menuOpen && (
          <div className="flex flex-col gap-2 mt-3 sm:hidden">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMenuOpen(false);
                  }}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-white/20 text-white shadow-lg"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <IconComponent size={20} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </nav>

      {/* Content */}
      <main className="max-w-6xl p-6 mx-auto">
        {activeTab === "clock" && (
          <div className="grid gap-8 lg:grid-cols-2">
            <DigitalClock />
            <AnalogClock />
          </div>
        )}
        {activeTab === "alarm" && <AlarmSystem />}
        {activeTab === "calculator" && <CalculatorApp />}
        {activeTab === "chat" && <ChatApp />}
      </main>
    </div>
  );
}

export default App;
