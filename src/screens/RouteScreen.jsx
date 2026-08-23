import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-routing-machine';
import { MapPin, AlertTriangle, Search, Loader2 } from 'lucide-react';

const CENTER = [28.6139, 77.2090]; // New Delhi

// Fix Leaflet's default icon issue in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Routing handler component to interface with leaflet-routing-machine
function RoutingHandler({ start, end, onRouteFound }) {
  const map = useMap();

  useEffect(() => {
    if (!start || !end) return;

    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(start[0], start[1]),
        L.latLng(end[0], end[1])
      ],
      routeWhileDragging: false,
      addWaypoints: false,
      show: false, // hide the text directions
      createMarker: () => null, // we will render our own markers via React
      lineOptions: {
        styles: [{ color: 'transparent', weight: 0 }] // hide default route line so we can draw custom segmented polylines
      },
      fitSelectedRoutes: true
    }).addTo(map);

    routingControl.on('routesfound', function (e) {
      const routes = e.routes;
      const route = routes[0];
      if (route && route.coordinates) {
        onRouteFound(route.coordinates);
      }
    });

    return () => {
      map.removeControl(routingControl);
    };
  }, [start, end, map, onRouteFound]);

  return null;
}

// Map click handler to set waypoints
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick([e.latlng.lat, e.latlng.lng]);
    }
  });
  return null;
}

export default function RouteScreen() {
  const [startPoint, setStartPoint] = useState(null);
  const [endPoint, setEndPoint] = useState(null);
  const [showRoute, setShowRoute] = useState(false);
  const [routeSegments, setRouteSegments] = useState([]);
  const [hazardCount, setHazardCount] = useState(0);
  const [clickState, setClickState] = useState('start'); // 'start' or 'end'
  const routeGeneratedRef = useRef(false);
  const [startSearch, setStartSearch] = useState('');
  const [endSearch, setEndSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (query, type) => {
    if (!query) return;
    setIsSearching(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (data && data.length > 0) {
        const coords = [parseFloat(data[0].lat), parseFloat(data[0].lon)];
        if (type === 'start') {
          setStartPoint(coords);
          setClickState('end');
        } else {
          setEndPoint(coords);
          setClickState('done');
        }
      } else {
        alert("Location not found. Try a different search term or tap the map.");
      }
    } catch (err) {
      console.error(err);
      alert("Error searching location.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleMapClick = (coords) => {
    if (clickState === 'start') {
      setStartPoint(coords);
      setEndPoint(null);
      setShowRoute(false);
      setRouteSegments([]);
      routeGeneratedRef.current = false;
      setClickState('end');
    } else {
      setEndPoint(coords);
      routeGeneratedRef.current = false;
      setClickState('done');
    }
  };

  const handleShowRoute = () => {
    if (startPoint && endPoint) {
      routeGeneratedRef.current = false;
      setShowRoute(true);
    }
  };

  const resetRoute = () => {
    setStartPoint(null);
    setEndPoint(null);
    setStartSearch('');
    setEndSearch('');
    setShowRoute(false);
    setRouteSegments([]);
    setHazardCount(0);
    routeGeneratedRef.current = false;
    setClickState('start');
  };

  const processCoordinates = (coords) => {
    if (routeGeneratedRef.current) return;
    routeGeneratedRef.current = true;
    
    const segments = [];
    // Number of segments to split the route into
    const numSegments = 5 + Math.floor(Math.random() * 5); // 5 to 9 segments
    const pointsPerSegment = Math.floor(coords.length / numSegments);
    
    let currentHazardCount = 0;
    
    for (let i = 0; i < numSegments; i++) {
      // Assign hazard to some segments randomly (max 3-5)
      const isHazard = Math.random() > 0.5 && currentHazardCount < 4; 
      if (isHazard) currentHazardCount++;
      
      let color = '#3b82f6'; // default blue
      let weight = 5;
      
      if (isHazard) {
        const r = Math.random();
        if (r < 0.4) color = '#ef4444'; // red (Very dangerous)
        else if (r < 0.7) color = '#eab308'; // yellow (Okaish)
        else color = '#22c55e'; // green (Not serious)
        weight = 7;
      }
      
      const segmentCoords = coords.slice(
        i * pointsPerSegment, 
        i === numSegments - 1 ? coords.length : (i + 1) * pointsPerSegment + 1
      );
      
      segments.push({
        id: i,
        positions: segmentCoords.map(c => [c.lat, c.lng]),
        color,
        weight,
        isHazard
      });
    }
    
    setRouteSegments(segments);
    setHazardCount(currentHazardCount);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-[68px]">
      {/* Top Controls */}
      <div className="bg-white p-4 shadow-sm z-[1000] relative">
        <div className="flex flex-col gap-3">
          <div className="flex gap-2 items-center">
            <div className="w-6 flex justify-center">
              <MapPin size={18} className="text-green-600" />
            </div>
            <div className="flex-1 flex gap-2">
              <input 
                type="text" 
                placeholder={startPoint ? `${startPoint[0].toFixed(4)}, ${startPoint[1].toFixed(4)}` : "Search Start or Tap Map"}
                className="flex-1 text-sm bg-gray-100 p-2 rounded-lg text-gray-700 outline-none focus:ring-1 focus:ring-blue-400 w-full"
                value={startSearch}
                onChange={e => setStartSearch(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch(startSearch, 'start')}
              />
              <button 
                onClick={() => handleSearch(startSearch, 'start')}
                className="bg-gray-100 p-2 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors flex-shrink-0"
                disabled={isSearching}
              >
                {isSearching ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
              </button>
            </div>
          </div>
          
          <div className="flex gap-2 items-center">
            <div className="w-6 flex justify-center">
              <MapPin size={18} className="text-red-600" />
            </div>
            <div className="flex-1 flex gap-2">
              <input 
                type="text" 
                placeholder={endPoint ? `${endPoint[0].toFixed(4)}, ${endPoint[1].toFixed(4)}` : "Search End or Tap Map"}
                className="flex-1 text-sm bg-gray-100 p-2 rounded-lg text-gray-700 outline-none focus:ring-1 focus:ring-blue-400 w-full"
                value={endSearch}
                onChange={e => setEndSearch(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch(endSearch, 'end')}
              />
              <button 
                onClick={() => handleSearch(endSearch, 'end')}
                className="bg-gray-100 p-2 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors flex-shrink-0"
                disabled={isSearching}
              >
                {isSearching ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
              </button>
            </div>
          </div>

          <div className="flex gap-2 mt-1">
            <button
              onClick={resetRoute}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-sm font-medium transition-colors"
            >
              Reset
            </button>
            <button
              onClick={handleShowRoute}
              disabled={!startPoint || !endPoint || showRoute}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                startPoint && endPoint && !showRoute
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                  : 'bg-blue-100 text-blue-400 cursor-not-allowed'
              }`}
            >
              Show Route
            </button>
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative z-0">
        <MapContainer 
          center={CENTER} 
          zoom={12} 
          className="w-full h-full"
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <MapClickHandler onMapClick={handleMapClick} />
          
          {startPoint && (
            <Marker position={startPoint} />
          )}
          
          {endPoint && (
            <Marker position={endPoint} />
          )}

          {showRoute && startPoint && endPoint && (
            <RoutingHandler 
              start={startPoint} 
              end={endPoint} 
              onRouteFound={processCoordinates} 
            />
          )}

          {routeSegments.map(segment => (
            <Polyline
              key={segment.id}
              positions={segment.positions}
              pathOptions={{ 
                color: segment.color,
                weight: segment.weight,
                opacity: 0.8
              }}
            />
          ))}
        </MapContainer>

        {/* Hazard Alert Overlay */}
        {showRoute && routeSegments.length > 0 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-[1000]">
            <div className={`p-4 rounded-xl shadow-lg border flex items-start gap-3 backdrop-blur-md ${
              hazardCount > 0 ? 'bg-orange-50/90 border-orange-200' : 'bg-green-50/90 border-green-200'
            }`}>
              {hazardCount > 0 ? (
                <AlertTriangle className="text-orange-500 shrink-0 mt-0.5" size={24} />
              ) : (
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                </div>
              )}
              
              <div>
                <h4 className={`font-bold text-sm ${hazardCount > 0 ? 'text-orange-900' : 'text-green-900'}`}>
                  {hazardCount > 0 ? 'Hazard Alert' : 'Clear Route'}
                </h4>
                <p className={`text-xs mt-1 ${hazardCount > 0 ? 'text-orange-800' : 'text-green-800'}`}>
                  {hazardCount > 0 
                    ? `⚠️ ${hazardCount} hazardous zones ahead on this route due to reported bad roads.` 
                    : 'No hazardous zones detected on this route. Safe travels!'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
