import React from "react";
import { Slide } from "react-awesome-reveal";
import styled from "styled-components";
import type { TypeDocProps, TypeSpecialities } from "./ListesHome";
import { capitalizeFirstLetter } from "../utils/fonctions";
import COLORS from "../../Styles/Styles";
import { Globe2, MapPin, Store, Truck, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { MdPhoneIphone } from "react-icons/md";
import { RiWhatsappLine } from "react-icons/ri";
import { GrInstagram } from "react-icons/gr";
import { PiSnapchatLogoBold } from "react-icons/pi";
import { SpecialityList } from "./SpecialityList";

export type TypeDocPropsResto = {
  _id: string;
  pseudo?: string;
  ville?: string;
  saveur?: string;
  profil?: string;
  galerie?: string[];
  description?: string;
  speciality?: string[];
  whatsapp?: string;
  instagram?: string;
  snapchat?: string;
  deliveryAvailable?: boolean;
  setGetOne: React.Dispatch<React.SetStateAction<TypeDocProps | null>>;
  specialities?: TypeSpecialities[];
  variant?: "home" | "dashboard";
};

export type CartItem = {
  idrestaurant: string;
  specialityId: string;
  quantity: number;
};

const Resto = ({
  _id,
  pseudo,
  ville,
  saveur,
  profil,
  galerie,
  description,
  speciality,
  whatsapp,
  instagram,
  snapchat,
  deliveryAvailable,
  setGetOne,
  specialities,
  variant = "dashboard",
}: TypeDocPropsResto) => {
  const actuPage = useLocation();
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/auth");
  };

  const handleTel = (value: string) => {
    const phone = value.replace(/\s/g, "");
    window.location.href = `tel:${phone}`;
  };

  const handleWhatsapp = (value: string) => {
    const phone = value.replace(/[^\d+]/g, "").replace("+", "");
    const message = encodeURIComponent(
      "Bonjour ! Je vous contacte depuis Nou Link. J'aimerais en savoir plus sur vos plats et passer une commande. Merci !",
    );
    window.open(
      `https://wa.me/${phone}?text=${message}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleInstagram = (value: string) => {
    window.open(
      `https://www.instagram.com/${value}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleSnapchat = (value: string) => {
    window.open(
      `https://www.snapchat.com/add/${value}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const handleClose = () => {
    setGetOne(null);
    const searchParams = new URLSearchParams(actuPage.search);
    if (!searchParams.has("restaurant")) return;

    searchParams.delete("restaurant");
    const search = searchParams.toString();
    navigate(
      {
        pathname: actuPage.pathname,
        search: search ? `?${search}` : "",
        hash: actuPage.hash,
      },
      { replace: true },
    );
  };

  return (
    <StyledResto className={variant === "home" ? "home-detail" : undefined}>
      <Slide direction="left" className="div-anim" triggerOnce>
        <div className="detail-topline">
          <span className="brand-mark">
            <Store size={16} aria-hidden="true" />
            Nou Link
          </span>
          <span className="recommendation">
            Dites que vous venez de Nou Link
          </span>
        </div>

        <section className="profile-hero">
          <div className="profile-image">
            {profil ? (
              <img
                src={profil}
                alt={pseudo ? `Profil de ${pseudo}` : "Profil du restaurant"}
              />
            ) : (
              <div className="image-placeholder">
                <Store size={48} aria-hidden="true" />
                <span>Nou Link</span>
              </div>
            )}
            {saveur && (
              <span className="profile-flavor">
                <Globe2 size={14} aria-hidden="true" />
                {capitalizeFirstLetter(saveur)}
              </span>
            )}
          </div>

          <div className="profile-info">
            <span className="profile-kicker">Restaurant partenaire</span>
            <h2>{pseudo || "Restaurant"}</h2>

            <div className="profile-facts">
              {ville && (
                <span className="profile-fact location">
                  <MapPin size={17} aria-hidden="true" />
                  {capitalizeFirstLetter(ville)}
                </span>
              )}
              <span
                className={`profile-fact delivery ${
                  deliveryAvailable ? "available" : "unavailable"
                }`}
              >
                <Truck size={17} aria-hidden="true" />
                {deliveryAvailable
                  ? "Livraison disponible"
                  : "Retrait sur place"}
              </span>
            </div>

            {(whatsapp || instagram || snapchat) && (
              <div className="contact-block">
                <h3>Contacter le restaurant</h3>
                <div className="contact-actions">
                  {whatsapp && (
                    <>
                      <button
                        type="button"
                        className="contact-button contact-phone"
                        aria-label="Appeler le restaurant"
                        onClick={() => handleTel(whatsapp)}
                      >
                        <MdPhoneIphone aria-hidden="true" />
                        <span>Appeler</span>
                      </button>
                      <button
                        type="button"
                        className="contact-button social-whatsapp"
                        aria-label="Contacter sur WhatsApp"
                        onClick={() => handleWhatsapp(whatsapp)}
                      >
                        <RiWhatsappLine aria-hidden="true" />
                        <span>WhatsApp</span>
                      </button>
                    </>
                  )}
                  {instagram && (
                    <button
                      type="button"
                      className="contact-button social-instagram"
                      aria-label="Ouvrir Instagram"
                      onClick={() => handleInstagram(instagram)}
                    >
                      <GrInstagram aria-hidden="true" />
                      <span>Instagram</span>
                    </button>
                  )}
                  {snapchat && (
                    <button
                      type="button"
                      className="contact-button social-snapchat"
                      aria-label="Ouvrir Snapchat"
                      onClick={() => handleSnapchat(snapchat)}
                    >
                      <PiSnapchatLogoBold aria-hidden="true" />
                      <span>Snapchat</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {description?.trim() && (
          <section className="description-panel">
            <span className="section-kicker">À propos</span>
            <p>{description}</p>
          </section>
        )}

        {!specialities && speciality && speciality.length > 0 && (
          <section className="legacy-specialities">
            <div className="section-heading">
              <div>
                <span className="section-kicker">À découvrir</span>
                <h3>Spécialités du restaurant</h3>
              </div>
              <span className="speciality-count">{speciality.length}</span>
            </div>
            <div className="speciality-tags">
              {speciality.map((spec, index) => (
                <span key={`${spec}-${index}`}>
                  <span aria-hidden="true">✦</span>
                  {capitalizeFirstLetter(spec)}
                </span>
              ))}
            </div>
          </section>
        )}

        {specialities && (
          <div className="menu-container">
            <SpecialityList
              idrestaurant={_id}
              specialities={specialities}
              onLogin={handleLogin}
            />
          </div>
        )}

        {galerie && galerie.length > 0 && (
          <section className="gallery-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">En images</span>
                <h3>Galerie du restaurant</h3>
              </div>
              <span className="gallery-count">
                {galerie.length} {galerie.length === 1 ? "photo" : "photos"}
              </span>
            </div>
            <div className="galerie">
              {galerie.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${pseudo || "Restaurant"} - photo ${index + 1}`}
                  loading="lazy"
                />
              ))}
            </div>
          </section>
        )}
      </Slide>

      {actuPage.pathname !== "/dashboard" && (
        <button
          type="button"
          className="close-button"
          aria-label="Fermer la fiche restaurant"
          onClick={handleClose}
        >
          <X size={21} aria-hidden="true" />
        </button>
      )}
    </StyledResto>
  );
};

export default Resto;

const StyledResto = styled.div`
  position: relative;
  box-sizing: border-box;
  width: min(calc(100% - 32px), 1160px);
  max-width: 1160px;
  min-width: 0;
  margin: 24px auto;
  padding: clamp(20px, 3.5vw, 36px);
  overflow: hidden;
  border: 1px solid #dce5ee;
  border-radius: 26px;
  background:
    radial-gradient(circle at 100% 0%, rgba(39, 142, 165, 0.06), transparent 25rem),
    ${COLORS.white};
  box-shadow: 0 18px 48px rgba(31, 64, 104, 0.14);
  color: ${COLORS.Texte};

  .div-anim {
    display: flex;
    width: 100%;
    min-width: 0;
    flex-direction: column;
    gap: 26px;
  }

  .detail-topline {
    display: flex;
    min-width: 0;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-right: 48px;
  }

  .brand-mark {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: ${COLORS.main};
    font-size: 0.9rem;
    font-weight: 800;
    letter-spacing: 0.02em;

    svg {
      color: ${COLORS.second};
    }
  }

  .recommendation {
    padding: 7px 11px;
    border: 1px solid rgba(39, 142, 165, 0.16);
    border-radius: 999px;
    background: #edf7f8;
    color: #226b78;
    font-size: 0.76rem;
    font-weight: 700;
  }

  .profile-hero {
    display: grid;
    min-width: 0;
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
    align-items: stretch;
    gap: clamp(20px, 3vw, 36px);
  }

  .profile-image {
    position: relative;
    min-width: 0;
    min-height: 300px;
    aspect-ratio: 1.22;
    overflow: hidden;
    border-radius: 21px;
    background: linear-gradient(140deg, #1f4068, #278ea5);

    > img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .image-placeholder {
    display: flex;
    width: 100%;
    height: 100%;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    color: ${COLORS.yellow};

    span {
      color: ${COLORS.white};
      font-size: 0.9rem;
      font-weight: 800;
      letter-spacing: 0.1em;
    }
  }

  .profile-flavor {
    position: absolute;
    bottom: 14px;
    left: 14px;
    display: inline-flex;
    max-width: calc(100% - 28px);
    min-height: 36px;
    align-items: center;
    gap: 7px;
    padding: 0 11px;
    border: 1px solid rgba(255, 255, 255, 0.55);
    border-radius: 999px;
    background: rgba(20, 44, 77, 0.86);
    color: ${COLORS.white};
    font-size: 0.78rem;
    font-weight: 800;
    backdrop-filter: blur(9px);

    svg {
      flex: 0 0 auto;
      color: ${COLORS.yellow};
    }
  }

  .profile-info {
    display: flex;
    min-width: 0;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 17px;
    padding: 10px 0;
  }

  .profile-kicker,
  .section-kicker {
    color: ${COLORS.second};
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .profile-info h2 {
    margin: -9px 0 0;
    color: ${COLORS.main};
    font-size: clamp(1.7rem, 3vw, 2.5rem);
    font-weight: 800;
    letter-spacing: -0.045em;
    line-height: 1.12;
    overflow-wrap: anywhere;
  }

  .profile-facts {
    display: flex;
    min-width: 0;
    flex-wrap: wrap;
    gap: 9px;
  }

  .profile-fact {
    display: inline-flex;
    min-width: 0;
    min-height: 39px;
    align-items: center;
    gap: 7px;
    padding: 0 11px;
    border: 1px solid #e1e8ef;
    border-radius: 11px;
    background: #f5f8fb;
    color: #42566f;
    font-size: 0.82rem;
    font-weight: 700;
    line-height: 1.3;
    overflow-wrap: anywhere;

    svg {
      flex: 0 0 auto;
    }
  }

  .profile-fact.location svg {
    color: ${COLORS.main};
  }

  .profile-fact.delivery.available {
    border-color: #ccebd9;
    background: #effaf3;
    color: #167747;
  }

  .profile-fact.delivery.unavailable {
    border-color: #d9e8ee;
    background: #f0f7fa;
    color: #426170;
  }

  .contact-block {
    width: 100%;
    min-width: 0;
    padding-top: 16px;
    border-top: 1px solid #e5ebf1;
  }

  .contact-block h3 {
    margin: 0 0 11px;
    color: ${COLORS.main};
    font-size: 0.88rem;
    font-weight: 800;
  }

  .contact-actions {
    display: flex;
    min-width: 0;
    flex-wrap: wrap;
    gap: 8px;
  }

  .contact-button {
    display: inline-flex;
    min-height: 42px;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 0 11px;
    border: 1px solid #dce5ee;
    border-radius: 11px;
    background: ${COLORS.white};
    color: ${COLORS.main};
    font: inherit;
    font-size: 0.78rem;
    font-weight: 800;
    cursor: pointer;
    transition:
      transform 160ms ease,
      box-shadow 160ms ease,
      background-color 160ms ease;

    svg {
      flex: 0 0 auto;
      font-size: 1.1rem;
    }

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 13px rgba(31, 64, 104, 0.12);
    }

    &:focus-visible {
      outline: 3px solid ${COLORS.yellow};
      outline-offset: 2px;
    }
  }

  .contact-button.social-whatsapp {
    border-color: #ccebd9;
    background: #effaf3;
    color: #167747;
  }

  .contact-button.social-instagram {
    border-color: #f0c5d9;
    background: #fff1f7;
    color: #b52e76;
  }

  .contact-button.social-snapchat {
    border-color: #eee18b;
    background: #fffbdc;
    color: #292929;
  }

  .description-panel,
  .legacy-specialities,
  .gallery-section {
    min-width: 0;
    padding: 20px;
    border: 1px solid #e0e7ef;
    border-radius: 17px;
    background: #f7f9fc;
  }

  .description-panel p {
    margin: 9px 0 0;
    color: #45566b;
    font-size: 0.94rem;
    line-height: 1.75;
    overflow-wrap: anywhere;
  }

  .section-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 15px;

    h3 {
      margin: 4px 0 0;
      color: ${COLORS.main};
      font-size: 1.15rem;
      font-weight: 800;
    }
  }

  .speciality-count,
  .gallery-count {
    display: grid;
    min-width: 34px;
    height: 34px;
    place-items: center;
    padding: 0 9px;
    border: 1px solid #e1e8ef;
    border-radius: 999px;
    background: ${COLORS.white};
    color: ${COLORS.main};
    font-size: 0.78rem;
    font-weight: 800;
  }

  .speciality-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 9px;

    > span {
      display: inline-flex;
      min-height: 38px;
      align-items: center;
      gap: 7px;
      padding: 0 12px;
      border: 1px solid #e0e7ef;
      border-radius: 999px;
      background: ${COLORS.white};
      color: #42566f;
      font-size: 0.83rem;
      font-weight: 700;
    }

    > span > span {
      color: #b38700;
    }
  }

  .menu-container {
    width: 100%;
    min-width: 0;
  }

  .menu-container > section {
    width: 100%;
    max-width: none;
    margin: 0;
  }

  .gallery-section {
    background: ${COLORS.white};
  }

  .galerie {
    display: grid;
    width: 100%;
    min-width: 0;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr));
    gap: 12px;

    img {
      display: block;
      width: 100%;
      aspect-ratio: 4 / 3;
      border-radius: 13px;
      background: ${COLORS.Fond};
      object-fit: cover;
      box-shadow: 0 4px 14px rgba(31, 64, 104, 0.1);
    }
  }

  .close-button {
    position: absolute;
    z-index: 3;
    top: 21px;
    right: 21px;
    display: grid;
    width: 40px;
    height: 40px;
    place-items: center;
    padding: 0;
    border: 1px solid #dce5ee;
    border-radius: 50%;
    background: ${COLORS.white};
    color: ${COLORS.main};
    box-shadow: 0 4px 14px rgba(31, 64, 104, 0.12);
    cursor: pointer;
    transition:
      transform 160ms ease,
      background-color 160ms ease,
      color 160ms ease;

    &:hover {
      transform: rotate(90deg);
      background: ${COLORS.main};
      color: ${COLORS.white};
    }

    &:focus-visible {
      outline: 3px solid ${COLORS.yellow};
      outline-offset: 2px;
    }
  }

  @media screen and (max-width: 760px) {
    width: calc(100% - 24px);
    padding: 20px;
    border-radius: 22px;

    .profile-hero {
      grid-template-columns: minmax(0, 1fr);
      gap: 19px;
    }

    .profile-image {
      min-height: 0;
      aspect-ratio: 16 / 10;
    }

    .profile-info {
      gap: 14px;
    }
  }

  @media screen and (max-width: 450px) {
    width: calc(100% - 16px);
    margin: 12px auto;
    padding: 15px;
    border-radius: 19px;

    .div-anim {
      gap: 18px;
    }

    .detail-topline {
      align-items: flex-start;
      flex-direction: column;
      gap: 9px;
      padding-right: 42px;
    }

    .recommendation {
      max-width: 100%;
      font-size: 0.7rem;
    }

    .profile-image {
      aspect-ratio: 1.2;
      border-radius: 16px;
    }

    .profile-info h2 {
      font-size: 1.7rem;
    }

    .profile-fact {
      min-height: 36px;
      padding: 0 9px;
      font-size: 0.76rem;
    }

    .contact-button {
      min-height: 40px;
      padding: 0 9px;
      font-size: 0.74rem;
    }

    .description-panel,
    .legacy-specialities,
    .gallery-section {
      padding: 15px;
      border-radius: 14px;
    }

    .close-button {
      top: 14px;
      right: 14px;
      width: 36px;
      height: 36px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .contact-button,
    .close-button {
      transition: none;
    }
  }
`;
