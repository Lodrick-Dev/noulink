import styled from "styled-components";
import COLORS from "../../Styles/Styles";
import { capitalizeFirstLetter } from "../utils/fonctions";
type TypePropsOne = {
  profil: string | undefined;
  name: string | undefined;
  saveur: string | undefined;
  localisation?: string | undefined;
  distanceKm?: number;
  id: string;
  actionClick: (id: string) => void;
};
const One = ({
  profil,
  name,
  localisation,
  distanceKm,
  saveur,
  id,
  actionClick,
}: TypePropsOne) => {
  return (
    <StyledOne
      type="button"
      className="restaurant-card"
      onClick={() => actionClick(id)}
    >
      <div className="img">
        {profil && <img src={profil} alt="" loading="lazy" />}
      </div>
      <div className="box-content">
        {name && <strong>{name}</strong>}
        {saveur && (
          <span className="the-span">
            Saveur : {capitalizeFirstLetter(saveur)}
          </span>
        )}
        {localisation && (
          <span className="location">
            <span aria-hidden="true">📍</span>
            {capitalizeFirstLetter(localisation)}
          </span>
        )}
        {distanceKm !== undefined && (
          <span className="distance">
            {distanceKm < 0.5
              ? "À moins de 1 km"
              : `À ${Math.round(distanceKm)} km`}
          </span>
        )}
      </div>
    </StyledOne>
  );
};

export default One;
const StyledOne = styled.button`
  box-sizing: border-box;
  width: min(100%, 290px);
  max-width: 290px;
  min-width: 0;
  flex: 1 1 250px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 0;
  border: 1px solid ${COLORS.Bordure};
  border-radius: 18px;
  background: ${COLORS.white};
  color: ${COLORS.black};
  font: inherit;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(31, 64, 104, 0.1);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    border-color 180ms ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${COLORS.second};
    box-shadow: 0 14px 30px rgba(31, 64, 104, 0.18);
  }

  &:focus-visible {
    outline: 3px solid ${COLORS.second};
    outline-offset: 3px;
  }

  .img {
    width: 100%;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    background: ${COLORS.Fond};

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 220ms ease;
    }
  }

  &:hover .img img {
    transform: scale(1.04);
  }

  .box-content {
    box-sizing: border-box;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 11px;
    padding: 15px;

    strong {
      width: 100%;
      color: ${COLORS.main};
      font-size: 1.05rem;
      line-height: 1.35;
      overflow-wrap: anywhere;
    }

    .the-span {
      display: inline-flex;
      max-width: 100%;
      align-items: center;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(244, 211, 94, 0.35);
      color: ${COLORS.main};
      font-size: 0.82rem;
      font-weight: 700;
      line-height: 1.3;
      overflow-wrap: anywhere;
    }

    .location {
      display: flex;
      width: 100%;
      min-width: 0;
      align-items: flex-start;
      gap: 7px;
      color: ${COLORS.TexteSecondaire};
      font-size: 0.9rem;
      line-height: 1.4;
      overflow-wrap: anywhere;
    }

    .distance {
      display: inline-flex;
      align-items: center;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(33, 191, 115, 0.12);
      color: #167747;
      font-size: 0.82rem;
      font-weight: 700;
    }
  }

  @media screen and (max-width: 450px) {
    width: 100%;
    max-width: 380px;
    flex-basis: auto;

    .box-content {
      gap: 9px;
      padding: 13px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    .img img {
      transition: none;
    }
  }
`;
