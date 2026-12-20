import { useState } from "react";
import styled from "styled-components";
import { Check, Clock3, Gift, PartyPopper, Sparkles } from "lucide-react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import COLORS from "../../Styles/Styles";
import { Dynamic } from "../../Context/ContextDynamique";
import { useAccount } from "../../Context/AccountContext";

const FreeYearAbonnementCard = () => {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [activating, setActivating] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { account, accountType, getAccount, loadingAccount } = useAccount();
  const { token, setIsPremium, setPopToPay } = Dynamic();

  const isDashboard = location.pathname === "/dashboard";
  const hasUsedOffer = Boolean(account?.freeYearClaimedAt);
  const alreadyActive = Boolean(account?.isPremium);

  const handleSelectOffer = async () => {
    if (!isDashboard) {
      navigate("/auth");
      return;
    }

    if (accountType !== "restaurant") {
      toast.error("Cette offre est réservée aux profils restaurant.");
      return;
    }
    if (!token) {
      toast.error("Votre session a expiré. Veuillez vous reconnecter.");
      return;
    }
    if (!acceptedTerms) {
      toast.warning("Veuillez accepter les conditions pour continuer.");
      return;
    }

    setActivating(true);
    try {
      await axios.post(
        `${import.meta.env.VITE_APP_API}restaurant/activate-free-year`,
        {},
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setIsPremium(true);
      setPopToPay(false);
      toast.success("Votre profil est activé gratuitement pour un an !");
      await getAccount();
    } catch (error: unknown) {
      const message =
        axios.isAxiosError(error) && error.response?.data?.message
          ? error.response.data.message
          : "Impossible d’activer l’offre pour le moment.";
      toast.error(message);
    } finally {
      setActivating(false);
    }
  };

  const unavailable = isDashboard && (alreadyActive || hasUsedOffer);
  const buttonLabel = unavailable
    ? alreadyActive
      ? "Profil déjà actif"
      : "Offre déjà utilisée"
    : isDashboard
      ? activating
        ? "Activation en cours…"
        : "Activer mon année gratuite"
      : "Référencer mon activité gratuitement";

  return (
    <Card>
      <div className="confetti confetti-one" aria-hidden="true" />
      <div className="confetti confetti-two" aria-hidden="true" />
      <div className="card-content">
        <div className="offer-topline">
          <span className="offer-label">
            <PartyPopper size={15} aria-hidden="true" />
            Offre limitée jusqu’au 31 janvier 2027
          </span>
          <span className="gift-icon">
            <Gift size={20} aria-hidden="true" />
          </span>
        </div>

        <p className="eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          C’est cadeau !
        </p>
        <h2 className="title">1 an pour faire briller ton activité</h2>
        <p className="intro">
          Crée ta vitrine Nou Link et présente tes spécialités sans rien payer
          pendant 12 mois.
        </p>

        <div className="offer-price">
          <strong>0 €</strong>
          <span>pendant 1 an</span>
        </div>

        <ul className="features">
          <li>
            <Check size={17} aria-hidden="true" />
            <span>Profil d’activité web et mobile</span>
          </li>
          <li>
            <Check size={17} aria-hidden="true" />
            <span>Présentation de tes spécialités</span>
          </li>
          <li>
            <Check size={17} aria-hidden="true" />
            <span>Galerie photos &amp; description</span>
          </li>
          <li>
            <Check size={17} aria-hidden="true" />
            <span>Réception et gestion de tes commandes en ligne</span>
          </li>
          <li>
            <Check size={17} aria-hidden="true" />
            <span>Notifications de tes nouvelles commandes</span>
          </li>
          <li>
            <Check size={17} aria-hidden="true" />
            <span>Sans renouvellement automatique</span>
          </li>
        </ul>

        <p className="expiry-note">
          <Clock3 size={16} aria-hidden="true" />
          Après 1 an, le profil est automatiquement désactivé. Aucun paiement ni
          renouvellement automatique.
        </p>

        {isDashboard && !unavailable && (
          <label className="terms-check">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
            />
            <span>
              J’accepte les <Link to="/cgu">CGU</Link> et les{" "}
              <Link to="/cgv">CGV</Link> de Nou Link, et confirme que mon
              activité concerne la Guyane, la Guadeloupe, la Martinique ou
              Mayotte.
            </span>
          </label>
        )}

        {isDashboard && hasUsedOffer && !alreadyActive && (
          <p className="used-note">
            Cette offre ne peut être activée qu’une seule fois par restaurant.
          </p>
        )}

        <button
          type="button"
          className="select-offer"
          onClick={handleSelectOffer}
          disabled={
            activating || (isDashboard && (loadingAccount || unavailable))
          }
        >
          {buttonLabel}
          {!unavailable && <Sparkles size={17} aria-hidden="true" />}
        </button>
        <p className="fine-print">
          Offre limitée à une activation par profil restaurant.
        </p>
      </div>
    </Card>
  );
};

export default FreeYearAbonnementCard;

const Card = styled.article`
  position: relative;
  width: min(100%, 410px);
  min-width: 0;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid rgba(198, 155, 22, 0.42);
  border-radius: 26px;
  background:
    radial-gradient(
      circle at 100% 0%,
      rgba(244, 211, 94, 0.3),
      transparent 36%
    ),
    linear-gradient(155deg, #fffdf4 0%, #ffffff 48%, #f5fbff 100%);
  box-shadow: 0 24px 70px rgba(31, 64, 104, 0.17);
  color: ${COLORS.Texte};

  .confetti {
    position: absolute;
    width: 110px;
    height: 110px;
    border-radius: 50%;
    pointer-events: none;
  }

  .confetti-one {
    top: -64px;
    right: 48px;
    background: rgba(244, 211, 94, 0.18);
  }

  .confetti-two {
    top: 120px;
    right: -80px;
    width: 150px;
    height: 150px;
    border: 18px solid rgba(39, 142, 165, 0.06);
  }

  .card-content {
    position: relative;
    z-index: 1;
    padding: 26px;
  }

  .offer-topline {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 20px;
  }

  .offer-label {
    display: inline-flex;
    min-height: 32px;
    align-items: center;
    gap: 7px;
    padding: 0 11px;
    border: 1px solid rgba(201, 157, 17, 0.35);
    border-radius: 999px;
    background: #fff3bb;
    color: #735600;
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.07em;
    text-transform: uppercase;
  }

  .gift-icon {
    display: grid;
    width: 40px;
    height: 40px;
    place-items: center;
    border-radius: 13px;
    background: ${COLORS.main};
    color: ${COLORS.yellow};
    transform: rotate(5deg);
  }

  .eyebrow {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0 0 7px;
    color: #9c7600;
    font-size: 0.76rem;
    font-weight: 800;
  }

  .title {
    margin: 0;
    color: ${COLORS.main};
    font-family: Georgia, serif;
    font-size: clamp(1.7rem, 5vw, 2.05rem);
    letter-spacing: -0.045em;
    line-height: 1.12;
  }

  .intro {
    margin: 10px 0 18px;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.84rem;
    line-height: 1.6;
  }

  .offer-price {
    display: flex;
    align-items: baseline;
    gap: 9px;
    padding: 15px 0;
    border-top: 1px solid rgba(31, 64, 104, 0.1);
    border-bottom: 1px solid rgba(31, 64, 104, 0.1);
    color: ${COLORS.main};

    strong {
      color: #aa7d00;
      font-size: 3.2rem;
      font-weight: 900;
      letter-spacing: -0.07em;
      line-height: 1;
    }

    span {
      font-size: 0.9rem;
      font-weight: 700;
    }
  }

  .features {
    display: grid;
    gap: 11px;
    margin: 19px 0;
    padding: 0;
    list-style: none;

    li {
      display: flex;
      align-items: flex-start;
      gap: 9px;
      color: ${COLORS.Texte};
      font-size: 0.82rem;
      line-height: 1.45;
    }

    svg {
      flex: 0 0 auto;
      color: #16834d;
    }
  }

  .expiry-note {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin: 0;
    padding: 11px 12px;
    border: 1px solid #dfeaf0;
    border-radius: 12px;
    background: #f3f8fb;
    color: #4a6074;
    font-size: 0.72rem;
    line-height: 1.5;

    svg {
      flex: 0 0 auto;
      margin-top: 1px;
      color: ${COLORS.second};
    }
  }

  .terms-check {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    margin-top: 14px;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.72rem;
    line-height: 1.5;

    input {
      width: 17px;
      height: 17px;
      flex: 0 0 auto;
      margin: 1px 0 0;
      accent-color: ${COLORS.main};
    }

    a {
      color: ${COLORS.main};
      font-weight: 800;
      text-underline-offset: 2px;
    }
  }

  .used-note {
    margin: 14px 0 0;
    color: #a53d2a;
    font-size: 0.75rem;
    line-height: 1.5;
  }

  .select-offer {
    display: flex;
    width: 100%;
    min-height: 50px;
    align-items: center;
    justify-content: center;
    gap: 9px;
    margin-top: 18px;
    padding: 12px 16px;
    border: 0;
    border-radius: 999px;
    background: linear-gradient(110deg, #f4d35e, #ffe88c);
    color: ${COLORS.main};
    font: inherit;
    font-size: 0.86rem;
    font-weight: 900;
    cursor: pointer;
    box-shadow: 0 8px 18px rgba(201, 157, 17, 0.2);
    transition:
      transform 160ms ease,
      box-shadow 160ms ease,
      filter 160ms ease;

    &:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 24px rgba(201, 157, 17, 0.27);
      filter: saturate(1.08);
    }

    &:focus-visible {
      outline: 3px solid ${COLORS.second};
      outline-offset: 3px;
    }

    &:disabled {
      background: #e8edf2;
      color: #6b7280;
      box-shadow: none;
      cursor: not-allowed;
    }
  }

  .fine-print {
    margin: 10px 0 0;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.66rem;
    text-align: center;
  }

  @media screen and (max-width: 450px) {
    border-radius: 21px;

    .card-content {
      padding: 21px;
    }
  }
`;
