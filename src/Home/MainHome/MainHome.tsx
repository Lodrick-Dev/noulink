import styled from "styled-components";
import { type FormEvent, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import COLORS from "../../Styles/Styles";
// import BarreSearch from "../../components/BarreSearch/BarreSearch";
import { Dynamic } from "../../Context/ContextDynamique";
import SaveurSelector from "./SaveurSelector/SaveurSelector";
import {
  type RegionCode,
  REGION_OPTIONS,
  clearRegionCookie,
  writeRegionCookie,
} from "../LandingPageV2/territories";

const REGION_FLAGS: Record<RegionCode, string> = {
  other: "🇫🇷",
  gy: "🇬🇫",
  gd: "🇬🇵",
  mt: "🇲🇶",
  my: "🇾🇹",
};

export type TypePropsHome = {
  setSaveur: React.Dispatch<React.SetStateAction<string>>;
  saveur: string;
  territoire: RegionCode | "";
  setTerritoire: React.Dispatch<React.SetStateAction<RegionCode | "">>;
};
const MainHome = ({
  setSaveur,
  saveur,
  territoire,
  setTerritoire,
}: TypePropsHome) => {
  const { setVille, ville, deleteCityCookie } = Dynamic();
  const [manualVille, setManualVille] = useState(ville);
  const [manualTerritoire, setManualTerritoire] = useState(territoire);
  const [cityValidated, setCityValidated] = useState(false);
  const [villeError, setVilleError] = useState("");

  useEffect(() => {
    setManualVille(ville);
  }, [ville]);

  useEffect(() => {
    setManualTerritoire(territoire);
  }, [territoire]);

  const cancelPositon = () => {
    setManualVille("");
    setCityValidated(false);
    setVille("");
    deleteCityCookie();
  };

  const clearTerritory = () => {
    setManualTerritoire("");
    setTerritoire("");
    clearRegionCookie();
  };

  const editCity = () => {
    setCityValidated(false);
    setManualTerritoire("");
    setTerritoire("");
    clearRegionCookie();
    setVilleError("");
  };

  const validateCity = () => {
    const city = manualVille.trim();
    if (!city) {
      setVilleError("Saisis une ville pour continuer.");
      return;
    }

    setManualVille(city);
    setVilleError("");
    setCityValidated(true);
    setVille(city);
    if (manualTerritoire) {
      setTerritoire(manualTerritoire);
      writeRegionCookie(manualTerritoire);
    }
  };

  const submitCity = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    validateCity();
  };

  const chooseTerritory = (code: RegionCode) => {
    const city = manualVille.trim();
    if (!cityValidated || !city) return;

    setManualTerritoire(code);
    setVilleError("");
    setTerritoire(code);
    writeRegionCookie(code);
    setVille(city);
  };

  return (
    <StyledMainHome>
      {/* <h1>Link up to favorite food</h1> */}
      <SaveurSelector saveur={saveur} setSaveur={setSaveur} />
      {/* <BarreSearch /> */}
      <form className="city-form" onSubmit={submitCity}>
        {!cityValidated && (
          <>
            <label htmlFor="home-city">Ville à explorer</label>
            <div className="city-input">
              <input
                id="home-city"
                type="text"
                value={manualVille}
                onChange={(event) => {
                  setManualVille(event.target.value);
                  setVilleError("");
                }}
                placeholder="Ville, commune"
              />
              <button
                type="submit"
                className="validate-city-button"
                aria-label="Valider la ville"
              >
                <span>Continuer</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
        {cityValidated && manualVille.trim() && !territoire && (
          <fieldset className="territory-picker">
            <legend>Dans quel territoire se trouve cette ville ?</legend>
            <div className="territory-options">
              {REGION_OPTIONS.map(({ code, name }) => (
                <button
                  key={code}
                  type="button"
                  className={`territory-option ${
                    manualTerritoire === code ? "selected" : ""
                  }`}
                  aria-pressed={manualTerritoire === code}
                  onClick={() => {
                    chooseTerritory(code);
                  }}
                >
                  <span className="territory-flag" aria-hidden="true">
                    {REGION_FLAGS[code]}
                  </span>
                  <span>{name}</span>
                  {manualTerritoire === code && (
                    <span className="territory-selected" aria-hidden="true">
                      ✓
                    </span>
                  )}
                </button>
              ))}
            </div>
          </fieldset>
        )}
        {villeError && (
          <p className="city-error" role="alert">
            {villeError}
          </p>
        )}
      </form>
      <div className="position">
        <span className="localisation">
          Ville sélectionnée :{" "}
          {ville || (territoire ? "Toutes les villes" : "Aucune ville sélectionnée")}
        </span>
        {territoire && (
          <span>
            Territoire :{" "}
            {REGION_OPTIONS.find(({ code }) => code === territoire)?.name}
          </span>
        )}
        {territoire && (
          <button
            type="button"
            className="clear-city"
            onClick={clearTerritory}
          >
            Retirer le territoire
          </button>
        )}
        {ville && cityValidated && (
          <button type="button" className="clear-city" onClick={editCity}>
            Modifier la ville
          </button>
        )}
        {ville && (
          <button type="button" className="clear-city" onClick={cancelPositon}>
            Effacer la ville
          </button>
        )}
        <span>Saveurs de : {saveur ? `${saveur} ✅` : "Tous"} </span>
      </div>
    </StyledMainHome>
  );
};

export default MainHome;
const StyledMainHome = styled.main`
  padding: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${COLORS.second};
  flex-direction: column;
  background: url("/assets/img3.png") center/cover no-repeat;
  .city-form {
    width: min(100%, 560px);
    color: ${COLORS.white};

    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 700;
    }

    .city-input {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 5px;
      border: 1px solid ${COLORS.Bordure};
      border-radius: 12px;
      background: ${COLORS.white};
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    input {
      min-width: 0;
      flex: 1;
      padding: 12px 14px;
      border: 0;
      border-radius: 8px;
      outline-color: ${COLORS.second};
      color: ${COLORS.black};
      font: inherit;
    }

    .territory-picker {
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
      margin: 14px 0 0;
      padding: 18px;
      border: 1px solid rgba(255, 255, 255, 0.62);
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.96);
      box-shadow: 0 12px 30px rgba(9, 33, 54, 0.18);
      color: ${COLORS.black};

      legend {
        max-width: 100%;
        padding: 5px 10px;
        border-radius: 8px;
        background: ${COLORS.main};
        color: ${COLORS.white};
        font-weight: 700;
        line-height: 1.4;
      }
    }

    .territory-options {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
      gap: 10px;
    }

    button {
      box-sizing: border-box;
      min-height: 48px;
      padding: 8px 12px;
      border: none;
      border-radius: 8px;
      background: ${COLORS.main};
      color: ${COLORS.white};
      font-weight: 700;
      cursor: pointer;
    }

    .validate-city-button {
      display: inline-flex;
      flex: 0 0 auto;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 0 17px;
      border-radius: 999px;
      background: linear-gradient(135deg, ${COLORS.main}, ${COLORS.second});
      box-shadow: 0 3px 9px rgba(31, 64, 104, 0.22);
      transition:
        box-shadow 150ms ease,
        transform 150ms ease;

      &:hover {
        box-shadow: 0 5px 13px rgba(31, 64, 104, 0.28);
        transform: translateY(-1px);
      }

      &:focus-visible {
        outline: 3px solid ${COLORS.yellow};
        outline-offset: 2px;
      }
    }

    .territory-option {
      display: flex;
      width: 100%;
      min-width: 0;
      min-height: 58px;
      align-items: center;
      gap: 11px;
      border: 1px solid ${COLORS.Bordure};
      border-radius: 12px;
      background: ${COLORS.white};
      color: ${COLORS.black};
      text-align: left;
      transition:
        border-color 150ms ease,
        background-color 150ms ease,
        box-shadow 150ms ease,
        transform 150ms ease;

      &:hover {
        border-color: ${COLORS.second};
        transform: translateY(-1px);
      }

      &:focus-visible {
        outline: 3px solid ${COLORS.second};
        outline-offset: 2px;
      }

      &.selected {
        border-color: ${COLORS.second};
        background: rgba(39, 142, 165, 0.12);
        box-shadow:
          inset 0 0 0 1px ${COLORS.second},
          0 4px 12px rgba(39, 142, 165, 0.14);
      }

      > span:nth-child(2) {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }
    }

    .territory-flag {
      display: grid;
      width: 34px;
      height: 34px;
      flex: 0 0 34px;
      place-items: center;
      border-radius: 10px;
      background: ${COLORS.Fond};
      font-size: 1.25rem;
      line-height: 1;
    }

    .territory-selected {
      display: grid;
      width: 24px;
      height: 24px;
      flex: 0 0 24px;
      place-items: center;
      border-radius: 50%;
      background: ${COLORS.green};
      color: ${COLORS.white};
      font-weight: 800;
    }

    .city-error {
      margin: 6px 0 0;
      color: #ffe0e0;
      font-size: 0.85em;
    }
  }

  h1 {
    color: ${COLORS.white};
    font-size: 3.7em;
    margin-bottom: 15px;
    letter-spacing: 0.2em;
  }
  .position {
    width: 100%;
    margin-top: 20px;
    .localisation {
      display: flex;
      align-items: center;
    }

    .clear-city {
      width: fit-content;
      margin: 5px;
      padding: 5px 10px;
      border: 1px solid ${COLORS.white};
      border-radius: 18px;
      background: transparent;
      color: ${COLORS.white};
      cursor: pointer;
    }
    > span {
      width: fit-content;
      background: rgba(70, 224, 255, 0.12); //rgb(244 211 94 / 53%)
      border: 1px solid rgba(4, 97, 125, 0.575);
      backdrop-filter: blur(3px);
      font-size: 0.8em;
      display: flex;
      border-radius: 18px;
      align-items: center;
      margin: 5px;
      display: flex;
      color: ${COLORS.white};
      padding: 5px 10px;
    }
  }

  @media screen and (max-width: 450px) {
    padding: 10px;

    h1 {
      width: 100%;
      text-align: center;
      font-size: 2em;
    }

    .city-form {
      .city-input {
        gap: 4px;
        padding: 4px;
      }

      input {
        padding: 11px 9px;
        font-size: 0.95rem;
      }

      .validate-city-button {
        gap: 4px;
        padding: 0 11px;
        font-size: 0.9rem;
      }

      .territory-picker {
        padding: 13px;
        border-radius: 14px;
      }

      .territory-options {
        gap: 8px;
      }

      .territory-option {
        min-height: 52px;
        padding: 8px 10px;
      }
    }
  }
`;
