import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { ArtLocation } from '@/data/locations';

interface IndiaMapProps {
  locations: ArtLocation[];
  onSelect: (location: ArtLocation) => void;
  selectedId: string | null;
}

function getRegionPalette(region: ArtLocation['region']) {
  switch (region) {
    case 'North':
      return { start: '#ff7a59', end: '#e83f6f', accent: '#ffd166' };
    case 'South':
      return { start: '#4cc9f0', end: '#4361ee', accent: '#ffdd57' };
    case 'East':
      return { start: '#2dc653', end: '#1f9d55', accent: '#f7b801' };
    case 'West':
    default:
      return { start: '#f4a261', end: '#e76f51', accent: '#ffe08a' };
  }
}

// Custom DivIcon marker with an Indian-inspired monument silhouette and colors by region
function createPinIcon(location: ArtLocation, isSelected: boolean): L.DivIcon {
  const palette = getRegionPalette(location.region);
  const gradientId = `pin-gradient-${location.id}`;
  const stroke = isSelected ? '#5e2a22' : '#fdfbf7';
  const pinShadow = isSelected ? '0 10px 22px rgba(94, 42, 34, 0.45)' : '0 8px 18px rgba(70, 41, 16, 0.35)';

  return L.divIcon({
    className: 'custom-pin-wrapper',
    html: `
      <div class="custom-pin ${isSelected ? 'custom-pin--active' : ''}">
        <svg width="44" height="58" viewBox="0 0 44 58" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:${pinShadow}">
          <defs>
            <linearGradient id="${gradientId}" x1="6" y1="6" x2="38" y2="40" gradientUnits="userSpaceOnUse">
              <stop stop-color="${palette.start}" />
              <stop offset="1" stop-color="${palette.end}" />
            </linearGradient>
          </defs>
          <path d="M22 2C10.95 2 2 10.95 2 22c0 14.7 20 33 20 33s20-18.3 20-33C42 10.95 33.05 2 22 2z" fill="url(#${gradientId})" stroke="${stroke}" stroke-width="2.2"/>
          <circle cx="22" cy="22" r="11.5" fill="#fffaf2" fill-opacity="0.95" />
          <path d="M22 14.3l3.3 3.6v1.7h2.4v8.2h-3.2v-2.7h-5v2.7h-3.2v-8.2h2.4v-1.7L22 14.3z" fill="${palette.end}" opacity="0.95"/>
          <path d="M17.9 24.3h8.2M19.5 21.8h1.7M22 21.8h1.7M20.4 27.8v-1.8M23.6 27.8v-1.8" stroke="${palette.accent}" stroke-width="1.1" stroke-linecap="round"/>
          <circle cx="22" cy="22" r="12.3" stroke="${palette.accent}" stroke-opacity="0.55" />
        </svg>
        <span class="custom-pin__pulse" style="background: ${isSelected ? 'rgba(232, 63, 111, 0.45)' : 'rgba(244, 162, 97, 0.38)'}"></span>
      </div>
    `,
    iconSize: [44, 58],
    iconAnchor: [22, 58],
    popupAnchor: [0, -58],
  });
}

export default function IndiaMap({ locations, onSelect, selectedId }: IndiaMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  // Initialize map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [22.5, 80],
      zoom: 5,
      minZoom: 4,
      maxZoom: 12,
      zoomControl: true,
      attributionControl: true,
      scrollWheelZoom: true,
    });

    // Use a warm-toned tile layer (Stadia/Stamen-like via CartoDB warm)
    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      }
    ).addTo(map);

    const markersLayer = L.layerGroup().addTo(map);
    mapRef.current = map;
    markersLayerRef.current = markersLayer;

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Update markers when locations change
  useEffect(() => {
    const markersLayer = markersLayerRef.current;
    if (!markersLayer) return;

    // Clear existing markers
    markersLayer.clearLayers();
    markersRef.current = {};

    locations.forEach((location) => {
      const isSelected = location.id === selectedId;
      const marker = L.marker(location.coordinates, {
        icon: createPinIcon(location, isSelected),
        title: location.name,
      });

      marker.bindTooltip(
        `<div style="font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:600;color:#5e361c;">${location.name}</div><div style="font-size:11px;color:#7d6f5d;margin-top:2px;">${location.state}</div>`,
        { direction: 'top', offset: [0, -58], className: 'custom-tooltip' }
      );

      marker.on('click', () => onSelect(location));
      markersLayer.addLayer(marker);
      markersRef.current[location.id] = marker;
    });
  }, [locations, selectedId, onSelect]);

  // Fly to selected location
  useEffect(() => {
    if (!selectedId || !mapRef.current) return;
    const location = locations.find((l) => l.id === selectedId);
    if (!location) return;
    mapRef.current.flyTo(location.coordinates, Math.max(mapRef.current.getZoom(), 7), {
      duration: 1.2,
    });
  }, [selectedId, locations]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[500px] rounded-2xl overflow-hidden"
      style={{ background: '#f3e8d0' }}
    />
  );
}
