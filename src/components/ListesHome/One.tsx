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
        <div className="cover">
          {profil ? (
            <img src={profil} alt="" loading="lazy" />
          ) : (
            <div className="image-placeholder">
              <Store size={38} aria-hidden="true" />
              <span>Nou Link</span>
            </div>
          )}
          <span className="cover-shade" aria-hidden="true" />

          {distanceKm !== undefined && (
            <span className="distance">
              <MapPin size={14} aria-hidden="true" />
              {distanceKm < 0.5
                ? "À moins de 1 km"
                : `À ${Math.round(distanceKm)} km`}
            </span>
          )}

          <div className="cover-copy">
            <strong>{displayName}</strong>
          </div>
        </div>

        <div className="card-content">
          <div className="meta-row">
            {localisation && (
              <span className="location">
                <MapPin size={16} aria-hidden="true" />
                {capitalizeFirstLetter(localisation)}
              </span>
            )}
            <span
              className={`service ${
                deliveryAvailable ? "delivery" : "pickup"
              }`}
            >
              <Truck size={15} aria-hidden="true" />
              {deliveryAvailable ? "Livraison" : "Retrait sur place"}
            </span>
          </div>

          <span className="card-footer">
            <span className="card-flavor">
              {saveur
                ? capitalizeFirstLetter(saveur)
                : "Saveur non renseignée"}
            </span>
            <span className="arrow-circle">
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </span>
        </div>
      </button>

      <button
        type="button"
        className="share-card"
        aria-label={`Partager la fiche de ${displayName}`}
        title="Partager la fiche"
        onClick={(event) => {
          event.stopPropagation();
          actionShare(id, displayName);
        }}
      >
        <Share2 size={18} aria-hidden="true" />
      </button>
    </StyledOne>
  );
};

export default One;

const StyledOne = styled.article`
  position: relative;
  display: flex;
  width: min(100%, 340px);
  max-width: 340px;
  min-width: 0;
  flex: 1 1 275px;
  overflow: hidden;
  border: 1px solid #dce5ee;
  border-radius: 23px;
  background: ${COLORS.white};
  box-shadow: 0 10px 28px rgba(31, 64, 104, 0.12);
  transition:
    transform 200ms ease,
    box-shadow 200ms ease,
    border-color 200ms ease;

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(39, 142, 165, 0.6);
    box-shadow: 0 18px 38px rgba(31, 64, 104, 0.2);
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

  .cover {
    position: relative;
    width: 100%;
    aspect-ratio: 1.3;
    overflow: hidden;
    background: linear-gradient(140deg, #1f4068, #278ea5);

    > img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 350ms ease;
    }
  }

  .open-card:hover .cover > img {
    transform: scale(1.05);
  }

  .image-placeholder {
    display: flex;
    width: 100%;
    height: 100%;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 9px;
    color: ${COLORS.yellow};

    span {
      color: ${COLORS.white};
      font-size: 0.9rem;
      font-weight: 800;
      letter-spacing: 0.1em;
    }
  }

  .cover-shade {
    position: absolute;
    inset: 20% 0 0;
    background: linear-gradient(
      180deg,
      rgba(11, 26, 45, 0) 0%,
      rgba(11, 26, 45, 0.18) 35%,
      rgba(11, 26, 45, 0.86) 100%
    );
    pointer-events: none;
  }

  .distance {
    position: absolute;
    z-index: 1;
    top: 14px;
    left: 14px;
    display: inline-flex;
    min-height: 34px;
    align-items: center;
    gap: 5px;
    padding: 0 10px;
    border: 1px solid rgba(255, 255, 255, 0.65);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.94);
    color: #167747;
    font-size: 0.74rem;
    font-weight: 800;
    box-shadow: 0 4px 12px rgba(11, 26, 45, 0.12);
    backdrop-filter: blur(8px);
  }

  .cover-copy {
    position: absolute;
    z-index: 1;
    right: 16px;
    bottom: 17px;
    left: 16px;
    display: flex;
    min-width: 0;
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;

    strong {
      width: 100%;
      color: ${COLORS.white};
      font-size: clamp(1.15rem, 4vw, 1.4rem);
      font-weight: 800;
      line-height: 1.2;
      text-shadow: 0 2px 9px rgba(0, 0, 0, 0.3);
      overflow-wrap: anywhere;
    }
  }

  .share-card {
    position: absolute;
    z-index: 2;
    top: 14px;
    right: 14px;
    display: grid;
    width: 42px;
    height: 42px;
    place-items: center;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.76);
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.95);
    color: ${COLORS.main};
    box-shadow: 0 5px 16px rgba(11, 26, 45, 0.2);
    cursor: pointer;
    backdrop-filter: blur(8px);
    transition:
      transform 160ms ease,
      background-color 160ms ease,
      color 160ms ease;

    &:hover {
      transform: translateY(-2px) scale(1.04);
      background: ${COLORS.main};
      color: ${COLORS.white};
    }
  }

  .card-content {
    display: flex;
    width: 100%;
    min-width: 0;
    flex: 1;
    flex-direction: column;
    gap: 15px;
    padding: 15px 16px 16px;
  }

  .meta-row {
    display: flex;
    min-width: 0;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .location,
  .service {
    display: inline-flex;
    min-width: 0;
    min-height: 34px;
    align-items: center;
    gap: 6px;
    padding: 0 10px;
    border-radius: 10px;
    font-size: 0.78rem;
    font-weight: 700;
    line-height: 1.25;
    overflow-wrap: anywhere;

    svg {
      flex: 0 0 auto;
    }
  }

  .location {
    border: 1px solid #e1e8ef;
    background: #f4f7fa;
    color: #42566f;

    svg {
      color: ${COLORS.main};
    }
  }

  .service.delivery {
    border: 1px solid #ccebd9;
    background: #effaf3;
    color: #167747;
  }

  .service.pickup {
    border: 1px solid #d9e8ee;
    background: #f0f7fa;
    color: #426170;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: auto;
    padding-top: 13px;
    border-top: 1px solid #e8edf2;
    color: ${COLORS.main};
    font-size: 0.84rem;
    font-weight: 800;

    .card-flavor {
      display: inline-flex;
      max-width: calc(100% - 44px);
      min-height: 32px;
      align-items: center;
      padding: 0 12px;
      border: 1px solid #e8c643;
      border-radius: 999px;
      background: ${COLORS.yellow};
      color: ${COLORS.main};
      overflow-wrap: anywhere;
    }

    .arrow-circle {
      display: grid;
      width: 34px;
      height: 34px;
      flex: 0 0 auto;
      place-items: center;
      border-radius: 50%;
      background: ${COLORS.yellow};
      color: ${COLORS.main};
      transition:
        transform 180ms ease,
        background-color 180ms ease;
    }
  }

  .open-card:hover .arrow-circle {
    transform: translate(2px, -2px);
    background: #ffdf67;
  }

  @media screen and (max-width: 450px) {
    width: 100%;
    max-width: 380px;
    flex: 0 1 auto;

    .cover {
      aspect-ratio: 1.42;
    }

    .cover-copy {
      right: 14px;
      bottom: 14px;
      left: 14px;
    }

    .distance {
      top: 11px;
      left: 11px;
    }

    .share-card {
      top: 11px;
      right: 11px;
      width: 40px;
      height: 40px;
    }

    .card-content {
      gap: 12px;
      padding: 13px 14px 14px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    .cover > img,
    .card-footer .arrow-circle,
    .share-card {
      transition: none;
    }
  }
`;
