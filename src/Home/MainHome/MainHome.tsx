import styled from "styled-components";
import { type FormEvent, useEffect, useState } from "react";
import { ArrowRight, ChevronDown, SlidersHorizontal } from "lucide-react";
import COLORS from "../../Styles/Styles";
// import BarreSearch from "../../components/BarreSearch/BarreSearch";
import { Dynamic } from "../../Context/ContextDynamique";
import SaveurSelector from "./SaveurSelector/SaveurSelector";

export type TypePropsHome = {
  setSaveur: React.Dispatch<React.SetStateAction<string>>;
  saveur: string;
  radiusKm: number;
  setRadiusKm: React.Dispatch<React.SetStateAction<number>>;
};
const MainHome = ({
  setSaveur,
  saveur,
  radiusKm,
  setRadiusKm,
}: TypePropsHome) => {
  const { setVille, ville, deleteCityCookie } = Dynamic();
  const [manualVille, setManualVille] = useState(ville);
  const [cityValidated, setCityValidated] = useState(false);
  const [villeError, setVilleError] = useState("");
  const [radiusExpanded, setRadiusExpanded] = useState(false);

  useEffect(() => {
    setManualVille(ville);
    setCityValidated(Boolean(ville.trim()));
    setRadiusExpanded(false);
  }, [ville]);

  const cancelPositon = () => {
    setManualVille("");
    setCityValidated(false);
    setRadiusExpanded(false);
    setVille("");
    deleteCityCookie();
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
    setRadiusExpanded(false);
    setVille(city);
  };

  const submitCity = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    validateCity();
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
        {cityValidated && manualVille.trim() && (
          <div className="search-radius">
            <button
              type="button"
              className={`radius-trigger ${radiusExpanded ? "is-open" : ""}`}
              aria-expanded={radiusExpanded}
              aria-controls="home-radius-options"
              aria-label={`Modifier le rayon de recherche, actuellement ${radiusKm} km`}
              onClick={() => setRadiusExpanded((expanded) => !expanded)}
            >
              <span className="radius-icon">
                <SlidersHorizontal size={18} aria-hidden="true" />
              </span>
              <span className="radius-trigger-copy">
                <span className="radius-caption">Rayon de recherche</span>
                <span className="radius-current">
                  {radiusKm} km <span>autour de {manualVille}</span>
                </span>
              </span>
              <span className="radius-action">
                {radiusExpanded ? "Fermer" : "Modifier"}
                <ChevronDown
                  className="radius-chevron"
                  size={17}
                  aria-hidden="true"
                />
              </span>
            </button>
            {radiusExpanded && (
              <div
                className="radius-panel"
                id="home-radius-options"
                role="group"
                aria-label="Choisir le rayon de recherche"
              >
                <span className="radius-prompt">Choisissez une distance</span>
                <div className="radius-options">
                  {[5, 10, 20, 50].map((radius) => (
                    <button
                      key={radius}
                      type="button"
                      className={`radius-option ${
                        radiusKm === radius ? "selected" : ""
                      }`}
                      aria-pressed={radiusKm === radius}
                      onClick={() => {
                        setRadiusKm(radius);
                        setRadiusExpanded(false);
                      }}
                    >
                      <span>{radius}</span>
                      <small>km</small>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        {villeError && (
          <p className="city-error" role="alert">
            {villeError}
          </p>
        )}
      </form>
      <div className="position">
        <span className="localisation">
          Ville : {ville || "Aucune"}
        </span>
        {ville && (
          <button type="button" className="clear-city" onClick={cancelPositon}>
            Effacer la ville
          </button>
        )}
        <span>Saveurs : {saveur ? `${saveur} ✅` : "Tous"} </span>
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

    .search-radius {
      box-sizing: border-box;
      width: min(100%, 390px);
      margin: 14px auto 0;
      padding: 6px;
      border: 1px solid rgba(255, 255, 255, 0.78);
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.96);
      box-shadow: 0 10px 24px rgba(9, 33, 54, 0.18);
      color: ${COLORS.black};
    }

    .radius-trigger {
      display: flex;
      width: 100%;
      min-height: 58px;
      align-items: center;
      gap: 11px;
      padding: 8px 10px;
      border-radius: 11px;
      background: transparent;
      color: ${COLORS.main};
      text-align: left;
      transition: background-color 150ms ease;

      &:hover {
        background: ${COLORS.Fond};
      }

      &:focus-visible {
        outline: 3px solid ${COLORS.yellow};
        outline-offset: 2px;
      }
    }

    .radius-icon {
      display: grid;
      width: 38px;
      height: 38px;
      flex: 0 0 auto;
      place-items: center;
      border-radius: 12px;
      background: rgba(31, 64, 104, 0.09);
      color: ${COLORS.main};
    }

    .radius-trigger-copy {
      display: flex;
      min-width: 0;
      flex: 1;
      flex-direction: column;
      gap: 2px;
    }

    .radius-caption {
      color: ${COLORS.TexteSecondaire};
      font-size: 0.76rem;
      font-weight: 600;
    }

    .radius-current {
      overflow: hidden;
      color: ${COLORS.main};
      font-size: 0.93rem;
      font-weight: 800;
      text-overflow: ellipsis;
      white-space: nowrap;

      span {
        font-size: 0.84rem;
        font-weight: 500;
      }
    }

    .radius-action {
      display: inline-flex;
      flex: 0 0 auto;
      align-items: center;
      gap: 3px;
      color: ${COLORS.main};
      font-size: 0.78rem;
      font-weight: 700;
    }

    .radius-chevron {
      transition: transform 150ms ease;
    }

    .radius-trigger.is-open .radius-chevron {
      transform: rotate(180deg);
    }

    .radius-panel {
      padding: 10px 4px 4px;
      border-top: 1px solid ${COLORS.Bordure};
    }

    .radius-prompt {
      display: block;
      margin: 0 2px 8px;
      color: ${COLORS.TexteSecondaire};
      font-size: 0.78rem;
    }

    .radius-options {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 6px;
    }

    .radius-option {
      display: inline-flex;
      min-width: 0;
      min-height: 42px;
      align-items: center;
      justify-content: center;
      gap: 3px;
      padding: 6px 4px;
      border: 1px solid ${COLORS.Bordure};
      border-radius: 10px;
      background: ${COLORS.white};
      color: ${COLORS.main};
      font: inherit;
      cursor: pointer;
      transition:
        background-color 150ms ease,
        color 150ms ease,
        box-shadow 150ms ease,
        transform 150ms ease;

      span {
        font-weight: 800;
      }

      small {
        font-size: 0.72rem;
      }

      &:hover {
        border-color: ${COLORS.main};
        transform: translateY(-1px);
      }

      &:focus-visible {
        outline: 3px solid ${COLORS.yellow};
        outline-offset: 2px;
      }

      &.selected {
        border-color: ${COLORS.main};
        background: linear-gradient(135deg, ${COLORS.main}, ${COLORS.second});
        box-shadow: 0 3px 8px rgba(31, 64, 104, 0.2);
        color: ${COLORS.white};
      }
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

      .search-radius {
        width: 100%;
      }
    }
  }
`;
