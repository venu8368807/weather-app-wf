import { useState } from 'react';

interface TimeSelectProps {
  selectedDay: string;
  setSelectedDay: (day: string) => void;
}

const TimeSelect: React.FC<TimeSelectProps> = ({ selectedDay, setSelectedDay }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Today'];

  const handleToggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleDaySelection = (day: string) => {
    setSelectedDay(day);
    setDropdownOpen(false);
  };

  return (
    <div className="relative">
      <div
        onClick={handleToggleDropdown}
        className="flex items-center gap-2 bg-[hsl(243,23%,30%)] px-3 py-1 rounded-md cursor-pointer hover:bg-[hsl(243,23%,40%)] transition"
      >
        <span className="text-white text-sm">{selectedDay}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>

      {dropdownOpen && (
        <div className="absolute right-0 top-full mt-1 w-32 bg-[hsl(243,23%,30%)] rounded-md shadow-lg z-10 max-h-60 overflow-y-auto">
          {weekDays.map((day) => (
            <div
              key={day}
              onClick={() => handleDaySelection(day)}
              className={`px-3 py-2 text-sm text-white cursor-pointer hover:bg-[hsl(243,23%,40%)] ${selectedDay === day ? 'bg-blue-500/30' : ''}`}
            >
              {day}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TimeSelect;
