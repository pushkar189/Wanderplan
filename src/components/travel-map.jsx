"use client";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { destinationColors } from "@/lib/trip-data";
import { Maximize2, Minus, Plus, X, Layers, RotateCcw, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN || "";
const ROUTE_SOURCE_ID = "route-source";
const ROUTE_SHADOW_LAYER_ID = "route-shadow";
const ROUTE_LINE_LAYER_ID = "route-line";
function groupByCity(itinerary) {
  const groups = [];
  let orderCounter = 1;
  for (const day of itinerary) {
    const last = groups[groups.length - 1];
    if (last && last.city === day.city) {
      last.nights++;
      last.endDay = day.day;
    } else {
      groups.push({
        city: day.city,
        nights: 1,
        order: orderCounter++,
        coordinates: day.coordinates,
        startDay: day.day,
        endDay: day.day
      });
    }
  }
  return groups;
}
function bezierSegment(a, b, curvature, segments = 36) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const distance = Math.sqrt(dx * dx + dy * dy);
  if (distance < 1e-4) return [a, b];
  const midLng = (a[0] + b[0]) / 2;
  const midLat = (a[1] + b[1]) / 2;
  const cx = midLng + -dy / distance * curvature * distance;
  const cy = midLat + dx / distance * curvature * distance;
  const points = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const oneMinusT = 1 - t;
    const lng = oneMinusT * oneMinusT * a[0] + 2 * oneMinusT * t * cx + t * t * b[0];
    const lat = oneMinusT * oneMinusT * a[1] + 2 * oneMinusT * t * cy + t * t * b[1];
    points.push([lng, lat]);
  }
  return points;
}
export function TravelMap({ trip, activeDay, onMarkerClick, isDarkMode }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const popupsRef = useRef([]);
  const onMarkerClickRef = useRef(onMarkerClick);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapStyle, setMapStyle] = useState("streets");
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [hoveredCity, setHoveredCity] = useState(null);
  const cityGroups = useMemo(() => groupByCity(trip.itinerary), [trip.itinerary]);
  const isRoundTrip = cityGroups[0]?.city === cityGroups[cityGroups.length - 1]?.city;
  useEffect(() => {
    onMarkerClickRef.current = onMarkerClick;
  }, [onMarkerClick]);
  const getActiveCityGroup = useCallback(
    () => cityGroups.find((g) => activeDay >= g.startDay && activeDay <= g.endDay) ?? cityGroups[0],
    [cityGroups, activeDay]
  );
  const getMapboxStyle = useCallback(() => {
    if (mapStyle === "satellite") return "mapbox://styles/mapbox/satellite-streets-v12";
    return isDarkMode ? "mapbox://styles/mapbox/dark-v11" : "mapbox://styles/mapbox/light-v11";
  }, [isDarkMode, mapStyle]);
  const ensureRouteLayers = useCallback((map) => {
    try {
      if (!map.getSource(ROUTE_SOURCE_ID)) {
        map.addSource(ROUTE_SOURCE_ID, {
          type: "geojson",
          data: {
            type: "Feature",
            geometry: { type: "LineString", coordinates: [] },
            properties: {}
          }
        });
      }
    } catch {
      return false;
    }
    try {
      if (!map.getLayer(ROUTE_LINE_LAYER_ID)) {
        map.addLayer({
          id: ROUTE_LINE_LAYER_ID,
          type: "line",
          source: ROUTE_SOURCE_ID,
          layout: {
            "line-cap": "round",
            "line-join": "round"
          },
          paint: {
            "line-color": isDarkMode ? "#22d3ee" : "#0f172a",
            "line-width": 2.2,
            "line-opacity": 1
          }
        });
      }
    } catch {
      return false;
    }
    map.setPaintProperty(ROUTE_LINE_LAYER_ID, "line-color", isDarkMode ? "#22d3ee" : "#0f172a");
    return true;
  }, [isDarkMode]);
  const buildArrowPointsForZoom = useCallback(
    (routeCoordinates, map, nodeCount) => {
      const arrowPoints = [];
      const zoom = map.getZoom();
      const spacingPx = nodeCount > 10 ? Math.max(65, 190 - zoom * 11) : Math.max(45, 165 - zoom * 13);
      const arrowSize = Math.max(10, Math.min(22, 10 + (zoom - 4) * 1.5));
      for (let i = 0; i < routeCoordinates.length - 1; i++) {
        const a = routeCoordinates[i];
        const b = routeCoordinates[i + 1];
        const aPx = map.project([a[0], a[1]]);
        const bPx = map.project([b[0], b[1]]);
        const segmentPx = Math.hypot(bPx.x - aPx.x, bPx.y - aPx.y);
        const zoomScaledMax = nodeCount > 10 ? Math.min(14, Math.max(4, Math.floor(zoom * 1.7))) : Math.min(20, Math.max(6, Math.floor(zoom * 2.2)));
        const maxArrowsPerSegment = zoomScaledMax;
        const arrowCount = Math.max(1, Math.min(maxArrowsPerSegment, Math.floor(segmentPx / spacingPx)));
        const bearing = Math.atan2(bPx.y - aPx.y, bPx.x - aPx.x) * 180 / Math.PI;
        for (let j = 1; j <= arrowCount; j++) {
          const t = j / (arrowCount + 1);
          arrowPoints.push({
            lngLat: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
            bearing,
            size: arrowSize
          });
        }
      }
      return arrowPoints;
    },
    []
  );
  const drawMarkersAndRoutes = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    if (!map.isStyleLoaded()) {
      map.once("style.load", () => {
        drawMarkersAndRoutes();
      });
      return;
    }
    markersRef.current.forEach((m) => m.remove());
    popupsRef.current.forEach((p) => p.remove());
    markersRef.current = [];
    popupsRef.current = [];
    if (map.getLayer(ROUTE_SHADOW_LAYER_ID)) map.removeLayer(ROUTE_SHADOW_LAYER_ID);
    if (cityGroups.length === 0) return;
    const routeCoordinates = [];
    const segmentCurves = [];
    for (let i = 0; i < cityGroups.length - 1; i++) {
      const a = cityGroups[i].coordinates;
      const b = cityGroups[i + 1].coordinates;
      const curvature = i % 2 === 0 ? 0.12 : -0.12;
      const curve = bezierSegment(a, b, curvature);
      segmentCurves.push(curve);
      if (i === 0) routeCoordinates.push(curve[0]);
      for (let k = 1; k < curve.length; k++) routeCoordinates.push(curve[k]);
    }
    const arrowPoints = buildArrowPointsForZoom(routeCoordinates, map, cityGroups.length);
    const routeLayersReady = ensureRouteLayers(map);
    if (!routeLayersReady) {
      map.once("styledata", () => drawMarkersAndRoutes());
      return;
    }
    const routeSource = map.getSource(ROUTE_SOURCE_ID);
    if (routeSource) {
      routeSource.setData({
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: routeCoordinates.length >= 2 ? routeCoordinates : []
        },
        properties: {}
      });
    }
    arrowPoints.forEach(({ lngLat, size }) => {
      let localBearing = 0;
      const arrowPx = map.project([lngLat[0], lngLat[1]]);
      let bestPrev = null;
      let bestNext = null;
      let bestDist = Number.POSITIVE_INFINITY;
      for (const curve of segmentCurves) {
        for (let i = 1; i < curve.length; i++) {
          const prev = curve[i - 1];
          const next = curve[i];
          const prevPx = map.project([prev[0], prev[1]]);
          const nextPx = map.project([next[0], next[1]]);
          const midX = (prevPx.x + nextPx.x) / 2;
          const midY = (prevPx.y + nextPx.y) / 2;
          const d = Math.hypot(midX - arrowPx.x, midY - arrowPx.y);
          if (d < bestDist) {
            bestDist = d;
            bestPrev = prev;
            bestNext = next;
          }
        }
      }
      if (bestPrev && bestNext) {
        const p0 = map.project([bestPrev[0], bestPrev[1]]);
        const p1 = map.project([bestNext[0], bestNext[1]]);
        localBearing = Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180 / Math.PI;
      }
      const el = document.createElement("div");
      el.style.cssText = `
        width:${size + 4}px;
        height:${size + 4}px;
        pointer-events:none;
        display:flex;
        align-items:center;
        justify-content:center;
        opacity:1;
      `;
      const arrow = document.createElement("div");
      arrow.style.cssText = `
        width:${size}px;
        height:${size}px;
        display:flex;
        align-items:center;
        justify-content:center;
        transform:rotate(${localBearing}deg);
        transform-origin:center;
        filter:drop-shadow(0 1px 2px rgba(0,0,0,0.45));
      `;
      arrow.innerHTML = `
        <svg width="${size}" height="${size}" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M2 7H9" stroke="${isDarkMode ? "#67e8f9" : "#0f172a"}" stroke-width="2" stroke-linecap="round"/>
          <path d="M7.5 4.5L10.8 7L7.5 9.5" stroke="${isDarkMode ? "#67e8f9" : "#0f172a"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;
      el.appendChild(arrow);
      markersRef.current.push(
        new mapboxgl.Marker({ element: el, anchor: "center" }).setLngLat(lngLat).addTo(map)
      );
    });
    cityGroups.forEach((group, index) => {
      const isStart = index === 0;
      const isEnd = index === cityGroups.length - 1;
      const isActive = activeDay >= group.startDay && activeDay <= group.endDay;
      const isPast = group.endDay < activeDay;
      const color = destinationColors[group.city] || "#6366f1";
      const badgeBg = isActive ? color : isPast ? "#10b981" : isDarkMode ? "#334155" : "#e2e8f0";
      const badgeTextColor = isActive || isPast ? "#ffffff" : isDarkMode ? "#94a3b8" : "#475569";
      const badgeSize = isActive ? 40 : 30;
      const fontSize = isActive ? 15 : 12;
      const borderColor = isActive ? "#fff" : isDarkMode ? "#475569" : "#c8d5e8";
      const glow = isActive ? `0 0 0 4px ${color}28, 0 0 20px ${color}55, 0 4px 14px rgba(0,0,0,0.3)` : "0 2px 8px rgba(0,0,0,0.22)";
      const labelBg = isDarkMode ? "rgba(15,23,42,0.92)" : "rgba(255,255,255,0.96)";
      const labelColor = isActive ? color : isDarkMode ? "#e2e8f0" : "#1e293b";
      const labelBorder = isActive ? `1px solid ${color}55` : isDarkMode ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.07)";
      let topRibbon = "";
      if (isRoundTrip && isStart && isEnd) {
        topRibbon = `
          <div style="display:flex;gap:3px;justify-content:center;margin-bottom:5px;">
            <span style="background:#84cc16;color:#1a2e05;font-size:9px;font-weight:700;padding:1px 7px;border-radius:3px;letter-spacing:0.02em;">Start</span>
            <span style="background:#0f172a;color:#fff;font-size:9px;font-weight:700;padding:1px 7px;border-radius:3px;letter-spacing:0.02em;">End</span>
          </div>`;
      } else if (isStart) {
        topRibbon = `
          <div style="display:flex;justify-content:center;margin-bottom:5px;">
            <span style="background:#84cc16;color:#1a2e05;font-size:9px;font-weight:700;padding:1px 9px;border-radius:3px;letter-spacing:0.02em;">Start</span>
          </div>`;
      } else if (isEnd) {
        topRibbon = `
          <div style="display:flex;justify-content:center;margin-bottom:5px;">
            <span style="background:#0f172a;color:#fff;font-size:9px;font-weight:700;padding:1px 9px;border-radius:3px;letter-spacing:0.02em;">End</span>
          </div>`;
      }
      const el = document.createElement("div");
      el.className = "travel-node";
      el.style.cssText = "cursor:pointer;display:flex;flex-direction:column;align-items:center;";
      el.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;">
          ${topRibbon}
          <div class="node-badge" style="
            width:${badgeSize}px;height:${badgeSize}px;
            border-radius:50%;
            background:${badgeBg};
            color:${badgeTextColor};
            display:flex;align-items:center;justify-content:center;
            font-weight:700;font-size:${fontSize}px;font-family:inherit;
            border:2.5px solid ${borderColor};
            box-shadow:${glow};
            transition:transform 0.15s ease,box-shadow 0.15s ease;
            position:relative;z-index:1;
          ">${group.order}</div>
          <div style="
            margin-top:5px;
            padding:3px 9px;
            border-radius:5px;
            font-size:11px;
            font-weight:${isActive ? "700" : "600"};
            font-family:inherit;
            color:${labelColor};
            background:${labelBg};
            border:${labelBorder};
            white-space:nowrap;
            box-shadow:0 1px 6px rgba(0,0,0,0.16);
            backdrop-filter:blur(8px);
            pointer-events:none;
            line-height:1.25;
          ">
            ${group.city}<span style="margin-left:4px;font-size:10px;font-weight:500;opacity:0.6;">${group.nights}n</span>
          </div>
        </div>
      `;
      el.addEventListener("mouseenter", () => {
        setHoveredCity(group.city);
        const badge = el.querySelector(".node-badge");
        if (badge) badge.style.transform = "scale(1.18)";
      });
      el.addEventListener("mouseleave", () => {
        setHoveredCity(null);
        const badge = el.querySelector(".node-badge");
        if (badge) badge.style.transform = "scale(1)";
      });
      el.addEventListener("click", () => {
        onMarkerClickRef.current(group.startDay);
        map.flyTo({ center: group.coordinates, zoom: Math.max(map.getZoom(), 7), duration: 1e3, essential: true });
      });
      const popup = new mapboxgl.Popup({ offset: 30, closeButton: false }).setHTML(`
        <div style="padding:10px 14px;min-width:148px;">
          <div style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;opacity:0.5;margin-bottom:3px;">
            Stop ${group.order} of ${cityGroups.length}
          </div>
          <div style="font-size:15px;font-weight:700;margin-bottom:4px;">${group.city}</div>
          <div style="font-size:12px;opacity:0.72;">
            ${group.nights} night${group.nights > 1 ? "s" : ""}&nbsp;&bull;&nbsp;Day ${group.startDay}${group.startDay !== group.endDay ? "\u2013" + group.endDay : ""}
          </div>
        </div>
      `);
      popupsRef.current.push(popup);
      markersRef.current.push(
        new mapboxgl.Marker({ element: el, anchor: "top" }).setLngLat(group.coordinates).setPopup(popup).addTo(map)
      );
    });
  }, [cityGroups, activeDay, isDarkMode, isRoundTrip, ensureRouteLayers, buildArrowPointsForZoom]);
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;
    try {
      const map = new mapboxgl.Map({
        container: mapContainerRef.current,
        style: getMapboxStyle(),
        center: [trip.centerCoordinates[0], trip.centerCoordinates[1]],
        zoom: trip.zoom,
        attributionControl: true
      });
      map.on("load", () => setIsMapLoaded(true));
      map.on("error", () => {
      });
      mapRef.current = map;
      return () => {
        map.remove();
        mapRef.current = null;
        setIsMapLoaded(false);
      };
    } catch {
      setIsMapLoaded(false);
    }
  }, [trip.id]);
  useEffect(() => {
    if (!isMapLoaded) return;
    drawMarkersAndRoutes();
  }, [isMapLoaded, drawMarkersAndRoutes]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isMapLoaded) return;
    let rafId = null;
    const redraw = () => {
      if (rafId != null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        drawMarkersAndRoutes();
      });
    };
    map.on("zoom", redraw);
    map.on("zoomend", redraw);
    return () => {
      map.off("zoom", redraw);
      map.off("zoomend", redraw);
      if (rafId != null) window.cancelAnimationFrame(rafId);
    };
  }, [isMapLoaded, drawMarkersAndRoutes]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isMapLoaded) return;
    map.setStyle(getMapboxStyle());
    const onStyleLoad = () => drawMarkersAndRoutes();
    map.once("style.load", onStyleLoad);
    return () => {
      map.off("style.load", onStyleLoad);
    };
  }, [isDarkMode, mapStyle, isMapLoaded, getMapboxStyle, drawMarkersAndRoutes]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isMapLoaded) return;
    const g = getActiveCityGroup();
    if (g) map.flyTo({ center: g.coordinates, zoom: Math.max(map.getZoom(), 6), duration: 1100 });
  }, [activeDay, isMapLoaded, getActiveCityGroup]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isMapLoaded || cityGroups.length === 0) return;
    const bounds = cityGroups.reduce(
      (acc, g) => acc.extend(g.coordinates),
      new mapboxgl.LngLatBounds(cityGroups[0].coordinates, cityGroups[0].coordinates)
    );
    map.fitBounds(bounds, { padding: 80, animate: true, duration: 1e3 });
  }, [trip.id, isMapLoaded]);
  useEffect(() => {
    const handler = () => {
      setIsFullscreen(!!document.fullscreenElement);
      setTimeout(() => mapRef.current?.resize(), 100);
    };
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);
  const activeGroup = getActiveCityGroup();
  return <div className="relative h-full w-full">
      <div
    ref={mapContainerRef}
    className="h-full w-full rounded-xl overflow-hidden"
    style={{ minHeight: "300px" }}
  />

      {
    /* Loading overlay */
  }
      {!isMapLoaded && <div className="absolute inset-0 bg-muted/90 backdrop-blur-sm flex items-center justify-center z-20 rounded-xl">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <p className="text-sm text-muted-foreground">Loading map...</p>
          </div>
        </div>}

      {
    /* Current city badge */
  }
      {activeGroup && isMapLoaded && <div className="absolute top-4 left-4 z-[1000]">
          <div
    className={cn(
      "bg-background/95 backdrop-blur-md rounded-xl px-4 py-3 shadow-xl border border-border/50 transition-all duration-300",
      hoveredCity && hoveredCity !== activeGroup.city ? "opacity-60" : "opacity-100"
    )}
  >
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <div
    className="w-3 h-3 rounded-full"
    style={{ backgroundColor: destinationColors[activeGroup.city] || "#6366f1" }}
  />
                <div
    className="absolute inset-0 w-3 h-3 rounded-full animate-ping"
    style={{ backgroundColor: destinationColors[activeGroup.city] || "#6366f1", opacity: 0.4 }}
  />
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground font-medium leading-tight">
                  Stop {activeGroup.order} &bull; Day {activeDay} of {trip.days}
                </p>
                <p className="text-sm font-bold text-foreground leading-tight">{activeGroup.city}</p>
              </div>
            </div>
          </div>
        </div>}

      {
    /* Map controls */
  }
      {isMapLoaded && <div className="absolute top-4 right-4 flex flex-col gap-1.5 z-[1000]">
          <Button variant="outline" size="icon" className="h-9 w-9 bg-background/95 backdrop-blur-md shadow-lg border-border/50 hover:bg-accent" onClick={() => mapRef.current?.zoomIn()}>
            <Plus className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-9 w-9 bg-background/95 backdrop-blur-md shadow-lg border-border/50 hover:bg-accent" onClick={() => mapRef.current?.zoomOut()}>
            <Minus className="h-4 w-4" />
          </Button>
          <div className="h-1.5" />
          <Button
    variant="outline"
    size="icon"
    className="h-9 w-9 bg-background/95 backdrop-blur-md shadow-lg border-border/50 hover:bg-accent"
    title="Reset view"
    onClick={() => {
      const map = mapRef.current;
      if (!map || cityGroups.length === 0) return;
      const bounds = cityGroups.reduce(
        (acc, g) => acc.extend(g.coordinates),
        new mapboxgl.LngLatBounds(cityGroups[0].coordinates, cityGroups[0].coordinates)
      );
      map.fitBounds(bounds, { padding: 80, animate: true });
    }}
  >
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button
    variant="outline"
    size="icon"
    className={cn("h-9 w-9 bg-background/95 backdrop-blur-md shadow-lg border-border/50 hover:bg-accent", mapStyle === "satellite" && "bg-primary/10 border-primary/40")}
    title="Toggle satellite"
    onClick={() => setMapStyle((p) => p === "streets" ? "satellite" : "streets")}
  >
            <Layers className="h-4 w-4" />
          </Button>
          <Button
    variant="outline"
    size="icon"
    className="h-9 w-9 bg-background/95 backdrop-blur-md shadow-lg border-border/50 hover:bg-accent"
    title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
    onClick={() => {
      if (!isFullscreen) mapContainerRef.current?.parentElement?.requestFullscreen?.();
      else document.exitFullscreen?.();
    }}
  >
            {isFullscreen ? <X className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
        </div>}

      {
    /* Round-trip legend */
  }
      {isRoundTrip && isMapLoaded && <div className="absolute bottom-16 left-4 z-[1000]">
          <div className="bg-background/95 backdrop-blur-md rounded-xl px-4 py-2.5 shadow-lg border border-border/50">
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-lime-500 flex items-center justify-center text-[9px] font-bold text-lime-950 shadow-md">S</div>
                <span className="font-medium text-foreground">Start</span>
              </div>
              <div className="w-px h-4 bg-border" />
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[9px] font-bold text-white shadow-md">E</div>
                <span className="font-medium text-foreground">End</span>
              </div>
            </div>
          </div>
        </div>}

      {
    /* Hover tooltip */
  }
      {hoveredCity && hoveredCity !== activeGroup?.city && isMapLoaded && <div className="absolute bottom-16 right-4 z-[1000] animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="bg-background/95 backdrop-blur-md rounded-lg px-3 py-2 shadow-lg border border-border/50">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
              <p className="text-xs font-semibold text-foreground">{hoveredCity}</p>
            </div>
          </div>
        </div>}

      {
    /* Stop progress dots */
  }
      {isMapLoaded && <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[1000]">
          <div className="bg-background/90 backdrop-blur-md rounded-full px-3 py-1.5 shadow-lg border border-border/50">
            <div className="flex items-center gap-1.5">
              {cityGroups.map((group, i) => {
    const isActive = activeDay >= group.startDay && activeDay <= group.endDay;
    const isPast = group.endDay < activeDay;
    const color = destinationColors[group.city] || "#6366f1";
    return <button
      key={i}
      onClick={() => onMarkerClick(group.startDay)}
      className={cn(
        "rounded-full transition-all duration-200",
        isActive ? "w-3.5 h-3.5 ring-2 ring-offset-1 ring-offset-background" : "w-2.5 h-2.5"
      )}
      style={{
        backgroundColor: isActive ? color : isPast ? "#10b981" : isDarkMode ? "#475569" : "#cbd5e1"
      }}
      title={`Stop ${group.order}: ${group.city}`}
    />;
  })}
            </div>
          </div>
        </div>}

      <style jsx global>{`
        .travel-node { user-select: none; }
        .mapboxgl-popup-content {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%) !important;
          border: 1px solid rgba(255,255,255,0.1) !important;
          border-radius: 10px !important;
          color: #f1f5f9 !important;
          padding: 0 !important;
        }
        .mapboxgl-popup-tip { border-top-color: #1e293b !important; }
      `}</style>
    </div>;
}
