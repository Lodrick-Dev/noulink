import styled from "styled-components";
import {
  ArrowUpRight,
  MapPin,
  Share2,
  Store,
  Truck,
} from "lucide-react";
import COLORS from "../../Styles/Styles";
import { capitalizeFirstLetter } from "../utils/fonctions";

type TypePropsOne = {
  profil: string | undefined;
  name: string | undefined;
  saveur: string | undefined;
  localisation?: string | undefined;
  distanceKm?: number;
  deliveryAvailable?: boolean;
  id: string;
  actionClick: (id: string) => void;
  actionShare: (id: string, name: string) => void;
};

const One = ({
  profil,
  name,
  localisation,
  distanceKm,
  deliveryAvailable,
  saveur,
  id,
  actionClick,
  actionShare,
}: TypePropsOne) => {
  const displayName = name || "Restaurant";

  return (
    <StyledOne className="restaurant-card">
      <button
        type="button"
        className="open-card"
        onClick={() => actionClick(id)}
        aria-label={`Voir la fiche de ${displayName}`}
      >
        <div className="img">
          {profil ? (
            <img src={profil} alt="" loading="lazy" />
          ) : (
            <div className="image-placeholder">
              <Store size={34} aria-hidden="true" />
              <span>Nou Link</span>
            </div>
          )}
          {saveur && (
            <span className="image-flavor">
              {capitalizeFirstLetter(saveur)}
            </span>
          )}
        </div>

        <div className="box-content">
          <div className="title-row">
            <strong>{displayName}</strong>
            {distanceKm !== undefined && (
              <span className="distance">
                {distanceKm < 0.5
                  ? "À moins de 1 km"
                  : `À ${Math.round(distanceKm)} km`}
              </span>
            )}
          </div>

          <div className="meta-row">
            {localisation && (
              <span className="location">
                <MapPin size={16} aria-hidden="true" />
                {capitalizeFirstLetter(localisation)}
              </span>
            )}
            {deliveryAvailable && (
              <span className="delivery">
                <Truck size={15} aria-hidden="true" />
                Livraison
              </span>
            )}
          </div>

          <span className="card-footer">
            Découvrir la fiche
            <ArrowUpRight size={17} aria-hidden="true" />
          </span>
        </div>
      </button>

      <button
        type="button"
        className="share-card"
        aria-label={`Partager la fiche de ${displayName}`}
        onClick={(event) => {
          event.stopPropagation();
          actionShare(id, displayName);
        }}
      >
        <Share2 size={17} aria-hidden="true" />
        <span>Partager</span>
      </button>
    </StyledOne>
  );
};

export default One;

const StyledOne = styled.article`
  position: relative;
  display: flex;
  width: min(100%, 330px);
  max-width: 330px;
  min-width: 0;
  flex: 1 1 260px;
  overflow: hidden;
  border: 1px solid #d5deea;
  border-radius: 20px;
  background: ${COLORS.white};
  box-shadow: 0 9px 24px rgba(31, 64, 104, 0.12);
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    border-color 180ms ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${COLORS.second};
    box-shadow: 0 16px 32px rgba(31, 64, 104, 0.18);
  }

  .open-card {
    display: flex;
    width: 100%;
    min-width: 0;
    flex-direction: column;
    padding: 0;
    border: 0;
    background: transparent;
    color: ${COLORS.Texte};
    font: inherit;
    text-align: left;
    cursor: pointer;
  }

  .open-card:focus-visible,
  .share-card:focus-visible {
    z-index: 2;
    outline: 3px solid ${COLORS.second};
    outline-offset: -3px;
  }

  .img {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    background: ${COLORS.Fond};

    > img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 240ms ease;
    }
  }

  .open-card:hover .img > img {
    transform: scale(1.045);
  }

  .image-placeholder {
    display: flex;
    width: 100%;
    height: 100%;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: linear-gradient(140deg, #1f4068, #278ea5);
    color: ${COLORS.yellow};

    span {
      color: ${COLORS.white};
      font-size: 0.9rem;
      font-weight: 800;
      letter-spacing: 0.08em;
    }
  }

  .image-flavor {
    position: absolute;
    bottom: 12px;
    left: 12px;
    max-width: calc(100% - 24px);
    overflow: hidden;
    padding: 6px 10px;
    border: 1px solid rgba(255, 255, 255, 0.7);
    border-radius: 999px;
    background: rgba(20, 44, 77, 0.88);
    color: ${COLORS.white};
    font-size: 0.75rem;
    font-weight: 800;
    text-overflow: ellipsis;
    white-space: nowrap;
    backdrop-filter: blur(8px);
  }

  .share-card {
    position: absolute;
    z-index: 1;
    top: 12px;
    right: 12px;
    display: inline-flex;
    min-height: 38px;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 0 12px;
    border: 1px solid rgba(255, 255, 255, 0.8);
    border-radius: 999px;
    background: ${COLORS.white};
    color: ${COLORS.main};
    box-shadow: 0 5px 16px rgba(20, 44, 77, 0.22);
    font: inherit;
    font-size: 0.8rem;
    font-weight: 800;
    cursor: pointer;
    transition:
      background-color 160ms ease,
      color 160ms ease,
      transform 160ms ease;

    &:hover {
      transform: translateY(-1px);
      background: ${COLORS.main};
      color: ${COLORS.white};
    }
  }

  .box-content {
    display: flex;
    width: 100%;
    min-width: 0;
    flex: 1;
    flex-direction: column;
    gap: 13px;
    padding: 16px;
  }

  .title-row {
    display: flex;
    min-width: 0;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;

    strong {
      min-width: 0;
      color: ${COLORS.main};
      font-size: 1.05rem;
      font-weight: 800;
      line-height: 1.35;
      overflow-wrap: anywhere;
    }
  }

  .distance {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    padding: 6px 9px;
    border: 1px solid rgba(33, 191, 115, 0.24);
    border-radius: 999px;
    background: #e8f8ef;
    color: #167747;
    font-size: 0.72rem;
    font-weight: 800;
    white-space: nowrap;
  }

  .meta-row {
    display: flex;
    min-width: 0;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .location,
  .delivery {
    display: inline-flex;
    min-width: 0;
    align-items: center;
    gap: 5px;
    padding: 7px 9px;
    border-radius: 9px;
    font-size: 0.78rem;
    font-weight: 700;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }

  .location {
    background: #eef3f8;
    color: #42566f;
  }

  .location svg {
    flex: 0 0 auto;
    color: ${COLORS.main};
  }

  .delivery {
    background: #e8f7f5;
    color: #147c75;
  }

  .delivery svg {
    flex: 0 0 auto;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: auto;
    padding-top: 12px;
    border-top: 1px solid #e4eaf1;
    color: ${COLORS.main};
    font-size: 0.83rem;
    font-weight: 800;

    svg {
      flex: 0 0 auto;
      transition: transform 160ms ease;
    }
  }

  .open-card:hover .card-footer svg {
    transform: translate(2px, -2px);
  }

  @media screen and (max-width: 450px) {
    width: 100%;
    max-width: 380px;
    flex: 0 1 auto;

    .box-content {
      gap: 11px;
      padding: 14px;
    }

    .share-card {
      top: 10px;
      right: 10px;
      min-height: 36px;
      padding: 0 10px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    .img > img,
    .card-footer svg {
      transition: none;
    }
  }
`;
