import styled, { keyframes } from "styled-components";
import {
  BadgeCheck,
  CreditCard,
  LockKeyhole,
  LockKeyholeOpen,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Dynamic } from "../../Context/ContextDynamique";
import axios from "axios";
import { toast } from "react-toastify";
import { useState } from "react";
import Loading from "../Loading/Loading";
import AbonnementCard from "./AbonnementCard";
import FreeYearAbonnementCard from "./FreeYearAbonnementCard";
import COLORS from "../../Styles/Styles";

const PopPay = () => {
  const { setPopToPay, userAuth, token } = Dynamic();
  const [waiting, setWaiting] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [isCheckedCGU, setIsCheckedCGU] = useState(false);
  const [acceptCGU, setAcceptCGU] = useState(false);

  const createSessionCheckout = async () => {
    if (!isChecked || !isCheckedCGU || !acceptCGU) {
      toast.warning(
        "Vous devez accepter les conditions et la renonciation avant de continuer.",
      );
      return;
    }
    if (!userAuth?.id) {
      toast.error("Un identifiant est nécessaire");
      return;
    }
    if (!userAuth.email) {
      toast.error("Un email est nécessaire");
      return;
    }
    if (!token) {
      toast.error("Aucun token en cours...");
      return;
    }

    setWaiting(true);
    try {
      const res = await axios({
        method: "post",
        url: `${import.meta.env.VITE_APP_API}stripe/create-checkout-session`,
        withCredentials: true,
        data: { email: userAuth.email, id: userAuth.id },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const sessionUrl = res.data;
      if (typeof sessionUrl !== "string" || !sessionUrl.startsWith("http")) {
        console.error("La réponse de paiement Stripe est invalide :", res.data);
        toast.error(
          "Impossible de créer le paiement sécurisé. Veuillez réessayer.",
        );
        setWaiting(false);
        return;
      }

      window.location.href = sessionUrl;
    } catch (error: unknown) {
      console.error("Erreur lors de la création du paiement Stripe :", error);
      toast.error(
        axios.isAxiosError(error)
          ? error.response?.data?.message ||
              "Une erreur est survenue lors de la création du paiement."
          : "Une erreur est survenue lors de la création du paiement.",
      );
      setWaiting(false);
    }
  };

  return (
    <StyledPopPay onClick={() => setPopToPay(false)}>
      <div
        className="offer-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="offer-dialog-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="close-dialog"
          aria-label="Fermer les offres"
          onClick={() => setPopToPay(false)}
        >
          <X size={21} aria-hidden="true" />
        </button>

        <header className="dialog-heading">
          <span className="heading-label">
            <LockKeyhole size={15} aria-hidden="true" />
            Activation du profil
          </span>
          <h2 id="offer-dialog-title">Choisissez votre offre</h2>
        </header>

        <div className="offer-options">
          <section className="offer-option free-option">
            <div className="option-heading">
              <span className="option-label">
                <Sparkles size={15} aria-hidden="true" />
                Option 1 · Gratuite
              </span>
              <h3>1 an offert</h3>
              <p>
                Aucun paiement demandé. Activez l’offre directement avec le
                bouton de la carte.
              </p>
            </div>
            <FreeYearAbonnementCard />
          </section>

          <section className="offer-option paid-option">
            <div className="option-heading">
              <span className="option-label">
                <CreditCard size={15} aria-hidden="true" />
                Option 2 · Payante
              </span>
              <h3>Abonnement annuel</h3>
              <p>
                Choisissez le Pack Découverte et réglez votre abonnement via
                Stripe.
              </p>
            </div>

            <AbonnementCard />

            <div className="paid-consent">
              <h4>Conditions de l’offre payante</h4>
              <label className="legal-row">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(event) => setIsChecked(event.target.checked)}
                />
                <span>
                  Je confirme que mon profil sera activé immédiatement après
                  paiement et je renonce à mon droit de rétractation (art.
                  L221-28 du Code de la Consommation).
                </span>
              </label>
              <label className="legal-row">
                <input
                  type="checkbox"
                  checked={isCheckedCGU}
                  onChange={(event) => setIsCheckedCGU(event.target.checked)}
                />
                <span>
                  J’ai lu et j’accepte les Conditions Générales d’Utilisation
                  (CGU) et de Vente (CGV) de Nou Link.
                </span>
              </label>
              <label className="legal-row">
                <input
                  type="checkbox"
                  checked={acceptCGU}
                  onChange={(event) => setAcceptCGU(event.target.checked)}
                />
                <span>
                  Je confirme que mes spécialités concernent la Guyane, la
                  Guadeloupe, la Martinique ou Mayotte.
                </span>
              </label>

              <button
                type="button"
                className="stripe-button"
                onClick={createSessionCheckout}
                disabled={waiting}
              >
                {waiting ? (
                  <>
                    <Loading />
                    Préparation du paiement…
                  </>
                ) : (
                  <>
                    <LockKeyholeOpen size={19} aria-hidden="true" />
                    Je continue
                  </>
                )}
              </button>
              <p className="secure-payment">
                <ShieldCheck size={16} aria-hidden="true" />
                Paiement sécurisé via Stripe
              </p>
            </div>
          </section>
        </div>
        <p className="dialog-footer">
          <BadgeCheck size={16} aria-hidden="true" />
          Vous pourrez choisir l’autre offre plus tard si votre situation
          change.
        </p>
      </div>
    </StyledPopPay>
  );
};

export default PopPay;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.99);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const StyledPopPay = styled.section`
  position: fixed;
  z-index: 50;
  inset: 0;
  display: flex;
  justify-content: center;
  overflow-y: auto;
  padding: 28px;
  background: rgba(15, 30, 48, 0.62);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);

  .offer-dialog {
    position: relative;
    width: min(1240px, 100%);
    box-sizing: border-box;
    margin: auto;
    padding: clamp(22px, 3vw, 38px);
    border: 1px solid rgba(255, 255, 255, 0.5);
    border-radius: 26px;
    background:
      radial-gradient(
        circle at 0% 0%,
        rgba(39, 142, 165, 0.08),
        transparent 25rem
      ),
      #f3f6fa;
    box-shadow: 0 28px 90px rgba(6, 20, 38, 0.35);
    animation: ${slideUp} 320ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .close-dialog {
    position: absolute;
    top: 20px;
    right: 20px;
    display: grid;
    width: 40px;
    height: 40px;
    place-items: center;
    border: 1px solid ${COLORS.Bordure};
    border-radius: 50%;
    background: ${COLORS.white};
    color: ${COLORS.main};
    cursor: pointer;

    &:hover {
      background: ${COLORS.main};
      color: ${COLORS.white};
    }

    &:focus-visible {
      outline: 3px solid ${COLORS.second};
      outline-offset: 2px;
    }
  }

  .dialog-heading {
    max-width: 720px;
    margin: 0 auto 28px;
    text-align: center;

    .heading-label {
      display: inline-flex;
      min-height: 31px;
      align-items: center;
      gap: 7px;
      padding: 0 11px;
      border: 1px solid #d5e0eb;
      border-radius: 999px;
      background: ${COLORS.white};
      color: ${COLORS.main};
      font-size: 0.73rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    h2 {
      margin: 13px 0 8px;
      color: ${COLORS.main};
      font-family: Georgia, serif;
      font-size: clamp(1.8rem, 4vw, 2.5rem);
      letter-spacing: -0.045em;
      line-height: 1.1;
    }

    p {
      margin: 0;
      color: ${COLORS.TexteSecondaire};
      font-size: 0.9rem;
      line-height: 1.6;
    }

    strong {
      color: #806000;
    }
  }

  .offer-options {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: 20px;
  }

  .offer-option {
    min-width: 0;
    padding: 18px;
    border: 1px solid #d6e0ea;
    border-radius: 21px;
    background: ${COLORS.white};
    box-shadow: 0 10px 28px rgba(31, 64, 104, 0.08);

    > :not(.option-heading) {
      width: min(100%, 410px);
      margin-right: auto;
      margin-left: auto;
    }
  }

  .free-option {
    border: 2px solid #e2bc37;
    background: linear-gradient(155deg, #fffdf3, #fff);
    box-shadow: 0 12px 32px rgba(184, 141, 0, 0.11);
  }

  .paid-option {
    border: 2px solid #c9d6e5;
  }

  .option-heading {
    max-width: 410px;
    margin: 0 auto 14px;

    .option-label {
      display: inline-flex;
      min-height: 29px;
      align-items: center;
      gap: 6px;
      padding: 0 10px;
      border-radius: 999px;
      background: #eaf1f8;
      color: ${COLORS.main};
      font-size: 0.69rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    h3 {
      margin: 10px 0 4px;
      color: ${COLORS.main};
      font-size: 1.1rem;
      font-weight: 850;
    }

    p {
      margin: 0;
      color: ${COLORS.TexteSecondaire};
      font-size: 0.78rem;
      line-height: 1.5;
    }
  }

  .free-option .option-label {
    background: #fff0a6;
    color: #715400;
  }

  .paid-consent {
    margin-top: 16px;
    padding: 17px;
    border: 1px solid #d8e2ec;
    border-radius: 16px;
    background: #f7f9fc;

    h4 {
      margin: 0 0 13px;
      color: ${COLORS.main};
      font-size: 0.9rem;
    }
  }

  .legal-row {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    margin: 10px 0;
    color: #41536a;
    font-size: 0.74rem;
    line-height: 1.5;

    input {
      width: 17px;
      height: 17px;
      flex: 0 0 auto;
      margin: 1px 0 0;
      accent-color: ${COLORS.main};
    }
  }

  .stripe-button {
    display: flex;
    width: 100%;
    min-height: 49px;
    align-items: center;
    justify-content: center;
    gap: 9px;
    margin-top: 16px;
    padding: 11px 15px;
    border: 0;
    border-radius: 12px;
    background: ${COLORS.main};
    color: ${COLORS.white};
    font: inherit;
    font-size: 0.82rem;
    font-weight: 800;
    cursor: pointer;
    transition:
      transform 160ms ease,
      background-color 160ms ease;

    &:hover:not(:disabled) {
      transform: translateY(-2px);
      background: #163252;
    }

    &:focus-visible {
      outline: 3px solid ${COLORS.yellow};
      outline-offset: 2px;
    }

    &:disabled {
      opacity: 0.7;
      cursor: wait;
    }
  }

  .secure-payment {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin: 11px 0 0;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.72rem;

    svg {
      color: #16834d;
    }
  }

  .dialog-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    margin: 21px 0 0;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.74rem;
    text-align: center;

    svg {
      flex: 0 0 auto;
      color: #16834d;
    }
  }

  @media screen and (max-width: 760px) {
    padding: 16px;

    .offer-options {
      grid-template-columns: minmax(0, 1fr);
      max-width: 520px;
      margin: 0 auto;
    }
  }

  @media screen and (max-width: 450px) {
    padding: 8px;

    .offer-dialog {
      padding: 58px 12px 18px;
      border-radius: 19px;
    }

    .close-dialog {
      top: 12px;
      right: 12px;
      width: 36px;
      height: 36px;
    }

    .dialog-heading {
      margin-bottom: 20px;
      text-align: left;
    }

    .offer-option {
      padding: 12px;
      border-radius: 17px;
    }

    .paid-consent {
      padding: 13px;
    }

    .dialog-footer {
      align-items: flex-start;
      justify-content: flex-start;
      text-align: left;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .offer-dialog {
      animation: none;
    }

    .stripe-button {
      transition: none;
    }
  }
`;
