import React from "react";
import { Slide } from "react-awesome-reveal";
import styled from "styled-components";
import type { TypeDocProps, TypeSpecialities } from "./ListesHome";
import { capitalizeFirstLetter } from "../utils/fonctions";
import COLORS from "../../Styles/Styles";
import { X } from "lucide-react";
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
  const handleTel = (v: string) => {
    if (!v) {
      alert("Numéro de téléphone non disponible");
      return;
    }
    const phone = v.replace(/\s/g, "");
    window.location.href = `tel:${phone}`;
  };
  const handleWhatsapp = (v: string) => {
    if (!v) {
      alert("Numéro de WhatsApp non disponible");
      return;
    }

    const phone = v.replace(/[^\d+]/g, "");

    const formattedPhone = phone.replace("+", "");

    const encodedMessage = encodeURIComponent(
      "Bonjour ! Je vous contacte depuis Nou Link. J'aimerais en savoir plus sur vos plats et passer une commande. Merci !",
    );

    const url = `https://wa.me/${formattedPhone}?text=${encodedMessage}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };
  const handleInstagram = (v: string) => {
    if (!v) {
      alert("Compte Instagram non disponible");
      return;
    }
    window.open(
      `https://www.instagram.com/${v}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  const handleSnapchat = (v: string) => {
    if (!v) {
      alert("Compte Snapchat non disponible");
      return;
    }
    window.open(
      `https://www.snapchat.com/add/${v}`,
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
        <em>Dites que vous venez de Nou Link</em>
        <div className="cards-profil">
          <img
            src={profil || "/assets/logo.png"}
            alt={pseudo ? `Profil de ${pseudo}` : "Profil du restaurant"}
          />
          <div className="infos-compte">
            <strong>{pseudo}</strong>
            <p className="lieu-text">📍 {capitalizeFirstLetter(ville)}</p>
            <p className="saveur-text">🌍 {capitalizeFirstLetter(saveur)}</p>
            <p
              className={`saveur-text delivery-status ${
                deliveryAvailable ? "available" : "unavailable"
              }`}
            >
              🚛{" "}
              {deliveryAvailable
                ? "Livraison disponible"
                : "Livraison non disponible"}
            </p>
            {description?.trim() && (
              <div className="info-description">
                <p>{description}</p>
              </div>
            )}
            {(whatsapp || instagram || snapchat) && (
              <div className="contact">
                {whatsapp && (
                  <>
                    <button
                      type="button"
                      className="i-contact contact-phone"
                      aria-label="Appeler le restaurant"
                      onClick={() => handleTel(whatsapp)}
                    >
                      <MdPhoneIphone aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="i-contact social-whatsapp"
                      aria-label="Contacter sur WhatsApp"
                      onClick={() => handleWhatsapp(whatsapp)}
                    >
                      <RiWhatsappLine aria-hidden="true" />
                    </button>
                  </>
                )}
                {instagram && (
                  <button
                    type="button"
                    className="i-contact social-instagram"
                    aria-label="Ouvrir Instagram"
                    onClick={() => handleInstagram(instagram)}
                  >
                    <GrInstagram aria-hidden="true" />
                  </button>
                )}
                {snapchat && (
                  <button
                    type="button"
                    className="i-contact social-snapchat"
                    aria-label="Ouvrir Snapchat"
                    onClick={() => handleSnapchat(snapchat)}
                  >
                    <PiSnapchatLogoBold aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
            {!specialities && speciality && speciality.length > 0 && (
              <div className="specialities">
                <span className="title">
                  Spécialité{speciality && speciality.length > 1 ? "s" : ""} (
                  {speciality?.length || 0}) :{" "}
                </span>
                {speciality &&
                  speciality.length > 0 &&
                  speciality.map((spec, i) => (
                    <span key={i} className="el">
                      ⭐ {capitalizeFirstLetter(spec)}
                    </span>
                  ))}
              </div>
            )}
          </div>
        </div>
        {specialities && (
          <SpecialityList
            idrestaurant={_id}
            specialities={specialities}
            onLogin={handleLogin}
          />
        )}
        <div className="galerie">
          {galerie &&
            galerie.length > 0 &&
            galerie.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${pseudo || "Restaurant"} - photo ${i + 1}`}
                loading="lazy"
              />
            ))}
        </div>
      </Slide>
      {actuPage.pathname !== "/dashboard" && (
        <button
          type="button"
          className="close-button"
          aria-label="Fermer la fiche restaurant"
          onClick={handleClose}
        >
          <X size={24} aria-hidden="true" />
        </button>
      )}
    </StyledResto>
  );
};

export default Resto;
const StyledResto = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 10px auto;
  max-width: 50%;
  position: relative;
  background: ${COLORS.main};
  padding: 30px;
  border-radius: 20px;
  overflow: hidden;
  em {
    color: ${COLORS.yellow};
    display: inline-block;
    white-space: nowrap;
    animation: defilement 20s linear infinite;
  }
  @keyframes defilement {
    0% {
      transform: translateX(300%);
    }

    100% {
      transform: translateX(-100%);
    }
  }
  .div-anim {
    display: flex;
    /* flex-wrap: wrap; */
    width: 100%;
    .cards-profil {
      /* border: solid 1px ${COLORS.grey}; */
      max-width: 100%;
      position: relative;
      padding: 15px;
      border-radius: 20px;
      display: flex;
      .legend {
        position: absolute;
        top: 0px;
        right: 10px;
        z-index: 30;
        display: block;
        font-size: 0.8em;
        color: white;
      }
      img {
        display: block;
        min-width: 30%;
        max-height: 30vh;
        border-radius: 15px;
        background: ${COLORS.black};
        padding: 10px;
      }
      .infos-compte {
        margin: 0px 20px;
        display: flex;
        flex-direction: column;
        .lieu-text,
        .saveur-text {
          color: ${COLORS.yellow};
        }
        strong,
        p {
          margin-top: 5px;
          color: white;
        }
        .info-description {
          max-height: 300px;
          /* min-height: 300px; */
          overflow: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
          padding: 10px;
          border-radius: 10px;
          background: #1f4068;
          box-shadow:
            inset 20px 20px 60px #1a3658,
            inset -20px -20px 60px #244a78;
          margin-bottom: 15px;
          border-bottom: solid 1px ${COLORS.grey};
        }
        .contact {
          display: flex;
          margin: 0px auto;
          border-bottom: solid 1px ${COLORS.grey};
          background: #1f4068;
          padding: 10px;
          border-radius: 10px;
          box-shadow:
            20px 20px 60px #1a3658,
            -20px -20px 60px #244a78;
          .i-contact {
            font-size: 2.8em;
            margin: 0px 10px;
            cursor: pointer;
            transition: 0.5s;
            border-radius: 5px;
            /* border: solid 1px white; */
            padding: 5px;
            background: #1f4068;
            box-shadow:
              20px 20px 60px #1a3658,
              -20px -20px 60px #244a78;
          }
          .i-contact:hover {
            background: linear-gradient(145deg, #1c3a5e, #21446f);
            box-shadow:
              20px 20px 60px #1a3658,
              -20px -20px 60px #244a78;
            transition: 0.5s;
            transform: scale(1.2);
          }
          .i-contact:active {
            background: linear-gradient(145deg, #1c3a5e, #21446f);
            box-shadow:
              20px 20px 60px #1a3658,
              -20px -20px 60px #244a78;
            transition: 0.5s;
            transition: 0.5s;
            transform: scale(1.2);
          }
          .i-contact:nth-child(1) {
            color: ${COLORS.white};
          }
          .i-contact:nth-child(2) {
            color: ${COLORS.green};
          }
          .i-contact:nth-child(3) {
            color: ${COLORS.purple};
          }
          .i-contact:nth-child(4) {
            color: ${COLORS.yellow};
          }
        }
        .specialities {
          display: flex;
          flex-direction: column;
          margin-top: 15px;
          max-height: 300px;
          min-height: 300px;
          overflow: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
          border-radius: 10px;
          padding: 10px;
          background: #1f4068;
          border-bottom: solid 1px ${COLORS.grey};
          box-shadow:
            inset 20px 20px 60px #1a3658,
            inset -20px -20px 60px #244a78;
          .title {
            display: block;
            width: 100%;
            color: ${COLORS.white};
          }
          .el {
            margin: 5px;
            color: ${COLORS.green};
            border-bottom: solid 1px ${COLORS.green};
          }
        }
      }
    }
    .galerie {
      max-width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      img {
        margin: 10px;
        width: 30%;
        box-shadow: 1px 1px 10px 2px ${COLORS.green};
      }
    }
  }
  .close-button {
    display: grid;
    place-items: center;
    position: absolute;
    z-index: 2;
    top: 14px;
    right: 14px;
    width: 42px;
    height: 42px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: rgba(238, 108, 77, 0.12);
    color: ${COLORS.red};
    cursor: pointer;
    transition:
      background 160ms ease,
      transform 160ms ease;

    &:hover {
      background: rgba(238, 108, 77, 0.2);
      transform: scale(1.05);
    }

    &:focus-visible {
      outline: 3px solid ${COLORS.second};
      outline-offset: 2px;
    }
  }
  @media screen and (max-width: 450px) {
    flex-direction: column;
    margin: 30px 0px;
    padding: 10px;
    min-width: 100%;
    .div-anim {
      width: 100%;
      .cards-profil {
        flex-direction: column;
        .legend {
          position: absolute;
          top: unset;
          bottom: 0px;
          right: 10px;
          z-index: 30;
        }
        img {
          width: 60%;
        }
        .infos-compte {
          margin: 0px;
          .contact {
            .i-contact {
              border-radius: 10px;
              font-size: 2.8em;
            }
          }
        }
      }
      .galerie {
        padding: 30px 0px;
        flex-wrap: nowrap;
        flex-direction: row;
        justify-content: flex-start;
        overflow: auto;
        scrollbar-width: none;
        -ms-overflow-style: none;
        img {
          margin: 10px;
          min-width: 80%;
        }
      }
    }
  }

  &.home-detail {
    box-sizing: border-box;
    width: min(calc(100% - 32px), 1120px);
    max-width: 1120px;
    flex: 1 1 100%;
    align-items: stretch;
    margin: 24px auto;
    padding: 28px;
    border: 1px solid ${COLORS.Bordure};
    border-radius: 24px;
    background: ${COLORS.white};
    box-shadow: 0 16px 42px rgba(31, 64, 104, 0.14);
    color: ${COLORS.black};

    em {
      align-self: flex-start;
      padding: 7px 12px;
      border-radius: 999px;
      background: rgba(39, 142, 165, 0.12);
      color: ${COLORS.main};
      font-size: 0.85rem;
      font-style: normal;
      font-weight: 700;
      white-space: normal;
      animation: none;
    }

    .div-anim {
      flex-direction: column;
      gap: 24px;
    }

    .cards-profil {
      box-sizing: border-box;
      width: 100%;
      max-width: none;
      display: grid;
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
      align-items: start;
      gap: 28px;
      padding: 0;
      border-radius: 0;

      > img {
        width: 100%;
        min-width: 0;
        height: 320px;
        max-height: none;
        padding: 0;
        border-radius: 18px;
        background: ${COLORS.Fond};
        object-fit: cover;
      }

      .infos-compte {
        min-width: 0;
        gap: 12px;
        margin: 0;

        strong,
        p {
          margin: 0;
          color: ${COLORS.black};
        }

        strong {
          font-size: clamp(1.4rem, 3vw, 2rem);
          line-height: 1.2;
          overflow-wrap: anywhere;
        }

        .lieu-text,
        .saveur-text {
          display: flex;
          width: fit-content;
          max-width: 100%;
          align-items: center;
          gap: 7px;
          padding: 8px 11px;
          border: 1px solid ${COLORS.Bordure};
          border-radius: 12px;
          background: ${COLORS.Fond};
          color: ${COLORS.main};
          line-height: 1.4;
          overflow-wrap: anywhere;
        }

        .delivery-status.available {
          border-color: rgba(33, 191, 115, 0.3);
          background: rgba(33, 191, 115, 0.1);
          color: #167747;
        }

        .delivery-status.unavailable {
          border-color: rgba(238, 108, 77, 0.3);
          background: rgba(238, 108, 77, 0.1);
          color: #a53d2a;
        }

        .info-description {
          max-height: none;
          margin: 0;
          padding: 16px;
          border: 1px solid ${COLORS.Bordure};
          border-radius: 14px;
          background: ${COLORS.Fond};
          box-shadow: none;
          overflow-wrap: anywhere;

          p {
            line-height: 1.6;
          }
        }

        .contact {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-start;
          gap: 10px;
          margin: 0;
          padding: 0;
          border: 0;
          background: transparent;
          box-shadow: none;

          .i-contact {
            display: grid;
            width: 46px;
            height: 46px;
            place-items: center;
            margin: 0;
            padding: 0;
            border: 1px solid ${COLORS.Bordure};
            border-radius: 13px;
            background: ${COLORS.Fond};
            box-shadow: none;
            font-size: 1.35rem;
            color: ${COLORS.main};

            svg {
              width: 23px;
              height: 23px;
              flex-shrink: 0;
            }

            &:hover {
              background: ${COLORS.main};
              color: ${COLORS.white};
              box-shadow: 0 5px 12px rgba(31, 64, 104, 0.2);
              transform: translateY(-2px);
            }
          }

          .i-contact.contact-phone {
            color: ${COLORS.main};
          }

          .i-contact.social-whatsapp {
            border-color: #b6e5cf;
            background: #effaf4;
            color: #128c5a;
          }

          .i-contact.social-instagram {
            border-color: #f0c5d9;
            background: #fff1f7;
            color: #c13584;
          }

          .i-contact.social-snapchat {
            border-color: #f2e16a;
            background: #fffbd6;
            color: #222222;
          }
        }

        .specialities {
          max-height: 220px;
          min-height: 0;
          margin-top: 0;
          padding: 14px;
          border: 1px solid ${COLORS.Bordure};
          border-radius: 14px;
          background: ${COLORS.Fond};
          box-shadow: none;

          .title {
            color: ${COLORS.main};
            font-weight: 700;
          }

          .el {
            color: ${COLORS.black};
            border-color: ${COLORS.Bordure};
          }
        }
      }
    }

    .galerie {
      width: 100%;
      max-width: none;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 12px;
      justify-content: stretch;
      align-items: stretch;
      margin-top: 4px;

      img {
        width: 100%;
        aspect-ratio: 4 / 3;
        margin: 0;
        border-radius: 14px;
        box-shadow: 0 4px 14px rgba(31, 64, 104, 0.12);
        object-fit: cover;
      }
    }

    .close-button {
      top: 18px;
      right: 18px;
    }
  }

  @media screen and (max-width: 760px) {
    &.home-detail {
      width: calc(100% - 24px);
      padding: 20px;

      .cards-profil {
        grid-template-columns: 1fr;
        gap: 18px;

        > img {
          height: auto;
          aspect-ratio: 16 / 10;
        }
      }
    }
  }

  @media screen and (max-width: 450px) {
    &.home-detail {
      width: calc(100% - 16px);
      margin: 12px auto;
      padding: 16px;
      border-radius: 18px;

      .close-button {
        top: 12px;
        right: 12px;
      }

      .div-anim {
        gap: 18px;
      }

      .cards-profil {
        gap: 14px;

        .infos-compte {
          gap: 10px;
        }
      }

      .galerie {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
  }
`;
