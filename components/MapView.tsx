"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import { Destination } from "@/lib/destinations";
import { LocationMarker } from "./LocationMarker";
import "mapbox-gl/dist/mapbox-gl.css";

type Props = {
  destinations: Destination[];
  height?: string;
  zoom?: number;
};

const MAP_STYLE = "mapbox://styles/mapbox/light-v11";

export function MapView({ destinations, height = "420px", zoom = 1.4 }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const [ready, setReady] = useState(false);
  const hasToken = Boolean(token);

  const bounds = useMemo(() => {
    const bound = new mapboxgl.LngLatBounds();
    destinations.forEach((dest) => bound.extend([dest.longitude, dest.latitude]));
    return bound;
  }, [destinations]);

  useEffect(() => {
    if (!hasToken || !containerRef.current || mapRef.current) return;
    if (typeof window === "undefined") return;

    mapboxgl.accessToken = token as string;
    mapRef.current = new mapboxgl.Map({
      container: containerRef.current,
      style: MAP_STYLE,
      center: [0, 20],
      zoom,
      cooperativeGestures: true
    });

    mapRef.current.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), "top-right");

    destinations.forEach((destination) => {
      const el = document.createElement("div");
      el.className = "marker";
      el.style.width = "16px";
      el.style.height = "16px";
      el.style.borderRadius = "9999px";
      el.style.backgroundColor = "#5BA199";
      el.style.border = "3px solid white";
      el.style.boxShadow = "0 6px 18px rgba(0,0,0,0.15)";

      const popup = new mapboxgl.Popup({ closeButton: false, offset: 12 }).setHTML(
        `<div style="font-weight:600;font-size:14px;color:#1E1F24">${destination.city}</div><div style="font-size:12px;color:#5BA199">View Spaces</div>`
      );

      new mapboxgl.Marker(el)
        .setLngLat([destination.longitude, destination.latitude])
        .setPopup(popup)
        .addTo(mapRef.current as mapboxgl.Map);
    });

    mapRef.current.fitBounds(bounds, { padding: 80, maxZoom: 4 });
    setReady(true);

    return () => {
      mapRef.current?.remove();
    };
  }, [bounds, destinations, hasToken, token, zoom]);

  if (!hasToken) {
    return (
      <div className="card p-6 flex flex-col gap-4" style={{ height }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-charcoal">Map preview unavailable</p>
            <p className="text-xs text-charcoal/70">Add NEXT_PUBLIC_MAPBOX_TOKEN to enable the interactive map.</p>
          </div>
          <span className="rounded-full bg-sage/20 text-sage px-3 py-1 text-xs font-semibold">Fallback view</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <LocationMarker key={destination.slug} destination={destination} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-sand/80 shadow-soft relative" style={{ height }}>
      <div ref={containerRef} className="w-full h-full" />
      {!ready && <div className="absolute inset-0 bg-white/60 animate-pulse" />}
    </div>
  );
}

