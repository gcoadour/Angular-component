import { useState } from 'react';
import MapComponent from './components/MapComponent';
import SearchBar from './components/SearchBar';
import NavigationCard from './components/NavigationCard';
import type { RouteInstruction } from './components/NavigationCard';
import MapControls from './components/MapControls';
import './index.css';

function App() {
  const [destination, setDestination] = useState<[number, number] | null>(null);
  const [destinationName, setDestinationName] = useState<string>('');

  // Navigation State
  const [navInfo, setNavInfo] = useState<{
      totalDistance: number;
      totalTime: number;
      nextInstruction: RouteInstruction | null;
  } | null>(null);

  const handleDestinationSelect = (lat: number, lon: number, name: string) => {
      setDestination([lat, lon]);
      setDestinationName(name);
      setNavInfo(null); // Reset until route calculates
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleRouteFound = (summary: any, instructions: any[]) => {
      // Summary has totalDistance (m) and totalTime (s)
      // Instructions is an array. We take the first meaningful one or 0.
      const next = instructions && instructions.length > 0 ? instructions[0] : null;

      setNavInfo({
          totalDistance: summary.totalDistance,
          totalTime: summary.totalTime,
          nextInstruction: next
      });
  };

  const cancelNavigation = () => {
      setDestination(null);
      setDestinationName('');
      setNavInfo(null);
  };

  return (
    <div className="h-screen w-screen bg-tesla-bg relative overflow-hidden font-sans">
      {/* Map Background */}
      <div className="absolute inset-0 z-0">
         <MapComponent
            destination={destination}
            onRouteFound={handleRouteFound}
         />
      </div>

      {/* UI Overlays */}

      {/* 1. Search Bar (Visible if no navigation active or condensed) */}
      {!navInfo && (
          <SearchBar onDestinationSelect={handleDestinationSelect} />
      )}

      {/* 2. Navigation Card (Visible when route is active) */}
      {navInfo && (
          <NavigationCard
             instruction={navInfo.nextInstruction}
             totalDistance={navInfo.totalDistance}
             totalTime={navInfo.totalTime}
             destinationName={destinationName}
             onCancel={cancelNavigation}
          />
      )}

      {/* 3. Map Controls */}
      <MapControls />

      {/* 4. Settings / Profile (Top Right Placeholder) */}
      <div className="absolute top-4 right-20 z-10">
           {/* Add user icon or settings here if needed */}
      </div>

    </div>
  );
}

export default App;
