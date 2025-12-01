import React, { useState, useRef, useEffect } from 'react';
import units from '../../assets/images/icon-units.svg';
import logo from '../../assets/images/logo.svg';
import tick from '../../assets/images/icon-checkmark.svg';

interface TopBarProps {
  switchImperial: boolean;
  setSwitchImperial: (value: boolean) => void;
}

const TopBar: React.FC<TopBarProps> = ({ switchImperial, setSwitchImperial }) => {
  const [menuExpanded, setMenuExpanded] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const clickedElement = event.target as Node;
      const isOutsideMenu = menuContainerRef.current && !menuContainerRef.current.contains(clickedElement);
      const isOutsideButton = toggleButtonRef.current && !toggleButtonRef.current.contains(clickedElement);

      if (isOutsideMenu && isOutsideButton) {
        setMenuExpanded(false);
      }
    };

    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  const toggleUnitsMenu = () => {
    setMenuExpanded(!menuExpanded);
  };

  const switchUnitSystem = (useImperial: boolean) => {
    setSwitchImperial(useImperial);
    setMenuExpanded(false);
  };

  return (
    <header className="flex justify-between items-center py-4 px-4 md:px-10 lg:px-20 relative z-50">
      <div className="flex items-center gap-2">
        <div className="w-[30vw] sm:w-[40vw] max-w-[150px]">
          <img src={logo} alt="weather now" className="h-8 md:h-10 w-auto" />
        </div>
      </div>

      <div className="relative">
        <div
          ref={toggleButtonRef}
          onClick={toggleUnitsMenu}
          className="flex items-center gap-2 bg-[hsl(243,27%,20%)] px-4 py-2 rounded-lg cursor-pointer hover:bg-[hsl(243,23%,30%)] transition"
        >
          <img src={units} className="w-[12px] sm:w-[15px] md:w-[18px]" alt="units" />
          <span className="text-white font-medium">Units</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-transform duration-200 ${menuExpanded ? 'rotate-180' : ''}`}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>

        {menuExpanded && (
          <div
            ref={menuContainerRef}
            className="absolute right-0 top-full mt-2 w-[250px] bg-[hsl(243,27%,20%)] rounded-lg shadow-xl border border-white/10 overflow-hidden z-50 p-2"
          >
            {/* Switch to Imperial/Metric */}
            <div
              onClick={() => switchUnitSystem(!switchImperial)}
              className="cursor-pointer bg-[hsl(243,23%,30%)] px-2 py-1 rounded-md text-white mb-2 hover:bg-[hsl(243,23%,40%)] transition"
            >
              {switchImperial ? 'Switch to Metric' : 'Switch to Imperial'}
            </div>

            {/* Temperature */}
            <p className="p-2 text-[hsl(240,6%,70%)] text-sm">Temperature</p>
            <div
              onClick={() => switchUnitSystem(false)}
              className={`cursor-pointer px-2 rounded-md mb-1 py-1 flex justify-between w-full text-white hover:bg-[hsl(243,23%,30%)] transition ${!switchImperial ? 'bg-[hsl(243,23%,30%)]' : ''}`}
            >
              <p>Celsius (°C)</p>
              {!switchImperial && <img src={tick} alt="tick" />}
            </div>
            <div
              onClick={() => switchUnitSystem(true)}
              className={`cursor-pointer px-2 rounded-md mb-1 py-1 flex justify-between w-full text-white hover:bg-[hsl(243,23%,30%)] transition ${switchImperial ? 'bg-[hsl(243,23%,30%)]' : ''}`}
            >
              <p>Fahrenheit (°F)</p>
              {switchImperial && <img src={tick} alt="tick" />}
            </div>

            <hr className="mt-3 border-[hsl(243,23%,30%)]" />

            {/* Wind Speed */}
            <p className="p-2 text-[hsl(240,6%,70%)] text-sm">Wind Speed</p>
            <div
              onClick={() => switchUnitSystem(false)}
              className={`cursor-pointer px-2 rounded-md mb-1 py-1 flex justify-between w-full text-white hover:bg-[hsl(243,23%,30%)] transition ${!switchImperial ? 'bg-[hsl(243,23%,30%)]' : ''}`}
            >
              <p>km/h</p>
              {!switchImperial && <img src={tick} alt="tick" />}
            </div>
            <div
              onClick={() => switchUnitSystem(true)}
              className={`cursor-pointer px-2 rounded-md mb-1 py-1 flex justify-between w-full text-white hover:bg-[hsl(243,23%,30%)] transition ${switchImperial ? 'bg-[hsl(243,23%,30%)]' : ''}`}
            >
              <p>mph</p>
              {switchImperial && <img src={tick} alt="tick" />}
            </div>

            <hr className="mt-3 border-[hsl(243,23%,30%)]" />

            {/* Precipitation */}
            <p className="p-2 text-[hsl(240,6%,70%)] text-sm">Precipitation</p>
            <div
              onClick={() => switchUnitSystem(false)}
              className={`cursor-pointer px-2 rounded-md mb-1 py-1 flex justify-between w-full text-white hover:bg-[hsl(243,23%,30%)] transition ${!switchImperial ? 'bg-[hsl(243,23%,30%)]' : ''}`}
            >
              <p>Millimeters (mm)</p>
              {!switchImperial && <img src={tick} alt="tick" />}
            </div>
            <div
              onClick={() => switchUnitSystem(true)}
              className={`cursor-pointer px-2 rounded-md mb-1 py-1 flex justify-between w-full text-white hover:bg-[hsl(243,23%,30%)] transition ${switchImperial ? 'bg-[hsl(243,23%,30%)]' : ''}`}
            >
              <p>Inches (in)</p>
              {switchImperial && <img src={tick} alt="tick" />}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default TopBar;
