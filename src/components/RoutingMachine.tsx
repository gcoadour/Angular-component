import L from 'leaflet';
import { createControlComponent } from '@react-leaflet/core';
import 'leaflet-routing-machine';

// Define the props for our routing machine
interface RoutingMachineProps {
  position?: 'topleft' | 'topright' | 'bottomleft' | 'bottomright';
  waypoints: L.LatLng[];
  color?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onRouteFound?: (summary: any, instructions: any[]) => void;
}

const createRoutineMachineLayer = (props: RoutingMachineProps) => {
  // @ts-ignore: L.Routing is added by leaflet-routing-machine
  const instance = L.Routing.control({
    waypoints: props.waypoints,
    lineOptions: {
      styles: [{ color: props.color || '#4a90e2', weight: 6, opacity: 0.8 }],
      extendToWaypoints: true,
      missingRouteTolerance: 0
    },
    show: false,
    addWaypoints: false,
    routeWhileDragging: false,
    fitSelectedRoutes: true,
    showAlternatives: false,
    containerClassName: 'hidden-routing-container'
  });

  if (props.onRouteFound) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      instance.on('routesfound', (e: any) => {
          const routes = e.routes;
          if (routes && routes.length > 0) {
              const route = routes[0];
              props.onRouteFound!(route.summary, route.instructions);
          }
      });
  }

  return instance;
};

const RoutingMachine = createControlComponent(createRoutineMachineLayer);

export default RoutingMachine;
