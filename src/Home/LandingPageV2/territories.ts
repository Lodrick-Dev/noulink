export type TerritoryCode = "gy" | "gd" | "mt" | "my";
export type RegionCode = TerritoryCode | "other";

export const REGION_OPTIONS: { code: RegionCode; name: string }[] = [
  { code: "other", name: "France/autre" },
  { code: "gy", name: "Guyane" },
  { code: "gd", name: "Guadeloupe" },
  { code: "mt", name: "Martinique" },
  { code: "my", name: "Mayotte" },
];

export const REGION_COOKIE = "noulink_region_v2";

const SIX_MONTHS_IN_SECONDS = 60 * 60 * 24 * 30 * 6;

export const readRegionCookie = () =>
  document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${REGION_COOKIE}=`))
    ?.split("=")[1];

export const isRegionCode = (
  value: string | undefined,
): value is RegionCode => REGION_OPTIONS.some(({ code }) => code === value);

export const getStoredRegionCode = (): RegionCode | "" => {
  const savedRegion = readRegionCookie();
  return isRegionCode(savedRegion) ? savedRegion : "";
};

export const writeRegionCookie = (value: string) => {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${REGION_COOKIE}=${value}; Max-Age=${SIX_MONTHS_IN_SECONDS}; Path=/; SameSite=Lax${secure}`;
};

export const clearRegionCookie = () => {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${REGION_COOKIE}=; Max-Age=0; Path=/; SameSite=Lax${secure}`;
};

export type Territory = {
  code: TerritoryCode;
  path: string;
  flag: string;
  name: string;
  locationLabel: string;
  inTerritory: string;
  culinaryAdjective: string;
  saveursLabel: string;
  areaLabel: string;
  cuisinePhrase: string;
  illustration: string;
  bounds: [west: number, south: number, east: number, north: number];
  polygon?: [longitude: number, latitude: number][];
};

export const TERRITORIES: Territory[] = [
  {
    code: "gy",
    path: "/gy",
    flag: "🇬🇫",
    name: "Guyane",
    locationLabel: "en Guyane",
    inTerritory: "en Guyane",
    culinaryAdjective: "guyanaises",
    saveursLabel: "Les saveurs de Guyane",
    areaLabel: "De Cayenne à Saint-Laurent-du-Maroni",
    cuisinePhrase: "La cuisine guyanaise",
    illustration: "/assets/guyane-vitrine.svg",
    bounds: [-54.6, 2.1, -51.6, 5.75],
    polygon: [
      [-54.6, 5.75],
      [-52.6, 5.75],
      [-52.3, 5.55],
      [-51.6, 4.75],
      [-51.65, 4.4],
      [-52, 3.8],
      [-52.4, 3.3],
      [-52.85, 2.1],
      [-54.4, 2.1],
      [-54.55, 2.6],
      [-54.45, 3.1],
      [-54.3, 3.7],
      [-54.2, 4.4],
      [-54.4, 5],
      [-54.6, 5.3],
    ],
  },
  {
    code: "gd",
    path: "/gd",
    flag: "🇬🇵",
    name: "Guadeloupe",
    locationLabel: "en Guadeloupe",
    inTerritory: "en Guadeloupe",
    culinaryAdjective: "guadeloupéennes",
    saveursLabel: "Les saveurs de Guadeloupe",
    areaLabel: "De Pointe-à-Pitre à Basse-Terre",
    cuisinePhrase: "La cuisine guadeloupéenne",
    illustration: "/assets/territoire-vitrine.svg",
    bounds: [-61.9, 15.75, -60.95, 16.55],
  },
  {
    code: "mt",
    path: "/mt",
    flag: "🇲🇶",
    name: "Martinique",
    locationLabel: "en Martinique",
    inTerritory: "en Martinique",
    culinaryAdjective: "martiniquaises",
    saveursLabel: "Les saveurs de Martinique",
    areaLabel: "De Fort-de-France au Marin",
    cuisinePhrase: "La cuisine martiniquaise",
    illustration: "/assets/territoire-vitrine.svg",
    bounds: [-61.25, 14.38, -60.8, 14.95],
  },
  {
    code: "my",
    path: "/my",
    flag: "🇾🇹",
    name: "Mayotte",
    locationLabel: "à Mayotte",
    inTerritory: "à Mayotte",
    culinaryAdjective: "mahoraises",
    saveursLabel: "Les saveurs de Mayotte",
    areaLabel: "De Mamoudzou aux villages de l’île",
    cuisinePhrase: "La cuisine mahoraise",
    illustration: "/assets/territoire-vitrine.svg",
    bounds: [45, -13.05, 45.3, -12.65],
  },
];

export const getTerritoryByCode = (code: string) =>
  TERRITORIES.find((territory) => territory.code === code);

export const getTerritoryByPath = (path: string) =>
  TERRITORIES.find((territory) => territory.path === path);

export const findTerritoryAtCoordinates = (
  longitude: number,
  latitude: number,
) => {
  const insidePolygon = (
    polygon: [number, number][],
  ): boolean => {
    let inside = false;

    for (
      let current = 0, previous = polygon.length - 1;
      current < polygon.length;
      previous = current++
    ) {
      const [currentLongitude, currentLatitude] = polygon[current];
      const [previousLongitude, previousLatitude] = polygon[previous];
      const crossesLatitude =
        currentLatitude > latitude !== previousLatitude > latitude;
      const intersectionLongitude =
        ((previousLongitude - currentLongitude) *
          (latitude - currentLatitude)) /
          (previousLatitude - currentLatitude) +
        currentLongitude;

      if (crossesLatitude && longitude < intersectionLongitude) {
        inside = !inside;
      }
    }

    return inside;
  };

  return TERRITORIES.find(
    ({ bounds: [west, south, east, north], polygon }) =>
      polygon
        ? insidePolygon(polygon)
        : longitude >= west &&
          longitude <= east &&
          latitude >= south &&
          latitude <= north,
  );
};
