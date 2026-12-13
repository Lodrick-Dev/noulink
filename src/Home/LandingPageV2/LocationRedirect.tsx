import { type FormEvent, useEffect, useState } from "react";
import styled from "styled-components";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import COLORS from "../../Styles/Styles";
import {
  findTerritoryAtCoordinates,
  readRegionCookie,
  getTerritoryByCode,
  TERRITORIES,
  writeRegionCookie,
} from "./territories";

const LEGACY_REGION_COOKIE = "noulink_region";

const normalizeTerritoryName = (value: string) =>
  value
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const isLocationSimulation = (search: string) => {
  const simulationRegion = new URLSearchParams(search).get("simulateLocation");
  return (
    import.meta.env.DEV &&
    Boolean(
      getTerritoryByCode(simulationRegion ?? "") ||
        simulationRegion === "other",
    )
  );
};

const getLegacyRegionCookie = () =>
  document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${LEGACY_REGION_COOKIE}=`))
    ?.split("=")[1];

const removeLegacyRegionCookie = () => {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LEGACY_REGION_COOKIE}=; Max-Age=0; Path=/; SameSite=Lax${secure}`;
};

export const clearRegionAndDisableDetection = () => {
  writeRegionCookie("disabled");
};

const LocationRedirect = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [status, setStatus] = useState<
    "hidden" | "prompt" | "locating" | "manual"
  >("hidden");
  const [manualTerritory, setManualTerritory] = useState("");
  const [manualError, setManualError] = useState("");
  const simulationRegion = new URLSearchParams(location.search).get(
    "simulateLocation",
  );
  const simulatedTerritory =
    import.meta.env.DEV && simulationRegion
      ? getTerritoryByCode(simulationRegion)
      : undefined;

  useEffect(() => {
    if (location.pathname !== "/") return;

    if (isLocationSimulation(location.search)) {
      setStatus("prompt");
      return;
    }

    const savedRegion = readRegionCookie();
    if (savedRegion) {
      const savedTerritory = getTerritoryByCode(savedRegion);
      if (savedTerritory) {
        navigate(savedTerritory.path, { replace: true });
      }
      return;
    }

    const previousChoice = getLegacyRegionCookie();
    if (previousChoice) {
      removeLegacyRegionCookie();
    }

    if (previousChoice === "disabled" || previousChoice === "unavailable") {
      writeRegionCookie("disabled");
    }
  }, [location.pathname, location.search, navigate]);

  const requestLocation = () => {
    if (isLocationSimulation(location.search)) {
      const simulatedTerritory = getTerritoryByCode(simulationRegion ?? "");
      if (simulatedTerritory) {
        navigate(simulatedTerritory.path, { replace: true });
      } else {
        setStatus("hidden");
      }
      return;
    }

    if (!navigator.geolocation) {
      writeRegionCookie("unavailable");
      setStatus("manual");
      return;
    }

    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const territory = findTerritoryAtCoordinates(
          coords.longitude,
          coords.latitude,
        );
        writeRegionCookie(territory?.code ?? "other");

        if (territory) {
          navigate(territory.path, { replace: true });
        } else {
          setStatus("hidden");
        }
      },
      () => {
        writeRegionCookie("unavailable");
        setStatus("manual");
      },
      {
        enableHighAccuracy: false,
        maximumAge: 60_000,
        timeout: 10_000,
      },
    );
  };

  const continueWithoutLocation = () => {
    if (!isLocationSimulation(location.search)) {
      writeRegionCookie("disabled");
    }
    setStatus("manual");
  };

  const chooseManualTerritory = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const territory = TERRITORIES.find(
      ({ name }) =>
        normalizeTerritoryName(name) ===
        normalizeTerritoryName(manualTerritory),
    );

    if (!territory) {
      setManualError(
        "Saisis Guyane, Guadeloupe, Martinique ou Mayotte.",
      );
      return;
    }

    if (!isLocationSimulation(location.search)) {
      writeRegionCookie(territory.code);
    }
    navigate(territory.path, { replace: true });
  };

  if (location.pathname !== "/" || status === "hidden") return null;

  return (
    <LocationNotice
      role="region"
      aria-labelledby="location-notice-title"
    >
      <div className="notice-icon">
        {status === "manual" ? (
          <MapPin size={21} aria-hidden="true" />
        ) : (
          <ShieldCheck size={21} aria-hidden="true" />
        )}
      </div>
      <div className="notice-copy">
        <strong id="location-notice-title">
          {status === "manual"
            ? "Tu peux choisir ton territoire manuellement."
            : status === "locating"
              ? "Vérification de ta région en cours…"
              : "Affichons les informations adaptées à ta région."}
        </strong>
        <p>
          {status === "manual"
            ? "Saisis le nom de ton territoire pour afficher la page qui lui est dédiée. Tu peux aussi rester sur la page générale."
            : status === "locating"
              ? "Ton navigateur va te demander l’autorisation. Tu peux la refuser à tout moment."
              : "Si tu l’autorises, ton navigateur vérifie si tu te trouves en Guyane, en Guadeloupe, en Martinique ou à Mayotte. Nou Link ne reçoit ni n’enregistre tes coordonnées précises ; seul le territoire détecté est mémorisé pendant 6 mois."}
        </p>
        {status === "manual" && (
          <form className="manual-form" onSubmit={chooseManualTerritory}>
            <label className="manual-field" htmlFor="manual-territory">
              Ton territoire
              <input
                id="manual-territory"
                type="text"
                value={manualTerritory}
                onChange={(event) => {
                  setManualTerritory(event.target.value);
                  setManualError("");
                }}
                placeholder="Guyane, Guadeloupe…"
                aria-invalid={Boolean(manualError)}
                aria-describedby={manualError ? "manual-territory-error" : undefined}
              />
            </label>
            <button className="primary" type="submit">
              Afficher ma page <ArrowRight size={16} aria-hidden="true" />
            </button>
            {manualError && (
              <p
                className="manual-error"
                id="manual-territory-error"
                role="alert"
              >
                {manualError}
              </p>
            )}
          </form>
        )}
        {status === "prompt" && (
          <p className="privacy-note">
            {import.meta.env.DEV && simulationRegion ? (
              <>
                Simulation activée :{" "}
                {simulatedTerritory
                  ? `position ${simulatedTerritory.inTerritory}.`
                  : "position en France hexagonale."}
              </>
            ) : (
              "Tu peux aussi saisir ton territoire manuellement ou rester sur la page générale."
            )}
          </p>
        )}
      </div>
      <div className="notice-actions">
        {status === "prompt" ? (
          <>
            <button
              className="primary"
              type="button"
              onClick={requestLocation}
            >
              Continuer <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              className="secondary"
              type="button"
              onClick={continueWithoutLocation}
            >
              Saisir mon territoire
            </button>
          </>
        ) : status === "manual" ? (
          <button
            className="secondary"
            type="button"
            onClick={() => setStatus("hidden")}
          >
            Continuer sur la page générale
          </button>
        ) : (
          <button
            className="secondary"
            type="button"
            onClick={() => setStatus("hidden")}
          >
            Continuer sur le site
          </button>
        )}
      </div>
    </LocationNotice>
  );
};

export default LocationRedirect;

const LocationNotice = styled.section`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  padding: 16px clamp(18px, 5vw, 64px);
  border-bottom: 1px solid rgba(39, 142, 165, 0.18);
  background: #edf7f7;
  color: ${COLORS.main};

  .notice-icon {
    display: grid;
    width: 42px;
    height: 42px;
    place-items: center;
    border-radius: 14px;
    background: rgba(39, 142, 165, 0.13);
    color: ${COLORS.second};
  }

  .notice-copy strong {
    display: block;
    font-size: 0.88rem;
  }

  .notice-copy p {
    margin: 4px 0 0;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.77rem;
    line-height: 1.55;
  }

  .notice-copy .privacy-note {
    color: ${COLORS.main};
    font-size: 0.72rem;
    font-weight: 600;
  }

  .manual-form {
    display: flex;
    align-items: flex-end;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }

  .manual-field {
    display: flex;
    min-width: min(100%, 230px);
    flex-direction: column;
    gap: 4px;
    color: ${COLORS.main};
    font-size: 0.72rem;
    font-weight: 700;
  }

  .manual-field input {
    min-height: 39px;
    padding: 0 12px;
    border: 1px solid ${COLORS.Bordure};
    border-radius: 999px;
    background: ${COLORS.white};
    color: ${COLORS.main};
    font: inherit;
    font-size: 0.74rem;
  }

  .manual-field input:focus-visible {
    outline: 3px solid ${COLORS.second};
    outline-offset: 2px;
  }

  .manual-error {
    flex-basis: 100%;
    margin: 0;
    color: #b42318 !important;
    font-size: 0.72rem !important;
  }

  .notice-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
  }

  button {
    display: inline-flex;
    min-height: 39px;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 0 13px;
    border: 1px solid transparent;
    border-radius: 999px;
    font: inherit;
    font-size: 0.74rem;
    font-weight: 700;
    white-space: nowrap;
    cursor: pointer;
  }

  button:focus-visible {
    outline: 3px solid ${COLORS.second};
    outline-offset: 3px;
  }

  .primary {
    background: ${COLORS.main};
    color: ${COLORS.white};
  }

  .primary:hover {
    background: ${COLORS.second};
  }

  .secondary {
    border-color: ${COLORS.Bordure};
    background: ${COLORS.white};
    color: ${COLORS.main};
  }

  .secondary:hover {
    border-color: ${COLORS.second};
  }

  @media (max-width: 760px) {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;
    padding: 14px 18px;

    .notice-icon {
      width: 36px;
      height: 36px;
    }

    .notice-actions {
      grid-column: 2;
      justify-content: flex-start;
    }
  }

  @media (max-width: 420px) {
    .notice-actions {
      flex-direction: column;
      align-items: stretch;
    }
  }
`;
