import styled from "styled-components";
import {
  ArrowRight,
  BellRing,
  Check,
  MapPin,
  Smartphone,
  Store,
  Utensils,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import AbonnementCard from "../../components/AbonnementCard/AbonnementCard";
import FreeYearAbonnementCard from "../../components/AbonnementCard/FreeYearAbonnementCard";
import COLORS from "../../Styles/Styles";
import { clearRegionAndDisableDetection } from "./LocationRedirect";
import { getTerritoryByPath, TERRITORIES } from "./territories";

const benefits = [
  {
    icon: Store,
    title: "Ta vitrine, toujours accessible",
    description:
      "Présente ton activité en ligne avec un profil clair, consultable sur mobile et ordinateur.",
  },
  {
    icon: Utensils,
    title: "Tes spécialités mises en valeur",
    description:
      "Ajoute tes plats, tes photos et les informations utiles pour aider les clients à choisir.",
  },
  {
    icon: BellRing,
    title: "Les commandes au même endroit",
    description:
      "Reçois les commandes passées sur Nou Link et suis leur évolution depuis ton espace vendeur.",
  },
];

const TerritoryLandingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const territory =
    getTerritoryByPath(location.pathname) ?? TERRITORIES[0];

  const disableLocation = () => {
    clearRegionAndDisableDetection();
    navigate("/", {
      replace: true,
      state: { showRegionalPageChoice: true },
    });
  };

  return (
    <Page>
      <Header>
        <a className="brand" href="/" aria-label="Nou Link, accueil">
          <img src="/svglogo.svg" alt="" />
          <span>Nou Link</span>
        </a>
        <div className="header-actions">
          <span className="territory">
            {territory.flag} {territory.name}
          </span>
          <button type="button" onClick={disableLocation}>
            Retirer ma localisation
          </button>
        </div>
      </Header>

      <main>
        <Hero>
          <div className="hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">
                <span aria-hidden="true">{territory.flag}</span> Pensé pour les
                talents culinaires {territory.inTerritory}
              </span>
              <h1>
                {territory.name === "Mayotte"
                  ? "Mayotte a du goût."
                  : `La ${territory.name} a du goût.`}
                <br />
                <em>Fais-le découvrir en ligne.</em>
              </h1>
              <p>
                Fais découvrir tes spécialités {territory.culinaryAdjective} et
                passe du bouche-à-oreille à une vitrine numérique qui rassemble
                tes plats, tes photos et tes informations.
              </p>
              <p className="audience">
                Restaurant, traiteur, food truck ou cuisine à domicile : Nou
                Link t’aide à présenter ton savoir-faire en ligne.
              </p>
              <div className="actions">
                <button className="primary" onClick={() => navigate("/auth")}>
                  Créer ma vitrine <ArrowRight size={18} aria-hidden="true" />
                </button>
                <button className="secondary" onClick={() => navigate("/home")}>
                  Découvrir les plats
                </button>
              </div>
              <div className="reassurance">
                <span>
                  <MapPin size={16} aria-hidden="true" /> {territory.areaLabel}
                </span>
                <span>
                  <Smartphone size={16} aria-hidden="true" /> Web et mobile
                </span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="image-wrap">
                <img
                  src={territory.illustration}
                  alt={`Illustration de la vitrine Nou Link pour ${territory.name}`}
                />
              </div>
              <div className="profile-card">
                <span className="profile-icon">
                  <Utensils size={19} aria-hidden="true" />
                </span>
                <span>
                  <strong>Ta vitrine Nou Link</strong>
                  <small>Spécialités · photos · commandes</small>
                </span>
                <span className="online-dot" aria-label="En ligne" />
              </div>
              <div className="location-chip">
                <MapPin size={15} aria-hidden="true" />
                {territory.saveursLabel}
              </div>
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
            </div>
          </div>
          <a className="scroll-cue" href="#avantages">
            Découvrir <span aria-hidden="true">↓</span>
          </a>
        </Hero>

        <Benefits id="avantages">
          <div className="section-heading">
            <span className="eyebrow">Une présence en ligne à ton image</span>
            <h2>
              Tes spécialités {territory.culinaryAdjective} méritent
              <br />
              <em>leur place sur le web.</em>
            </h2>
            <p>
              Aujourd’hui, beaucoup de clients découvrent de nouvelles adresses
              et de nouveaux plats en ligne. Donne-leur un endroit simple pour
              découvrir ce que tu proposes.
            </p>
          </div>
          <div className="benefit-grid">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <article className="benefit-card" key={title}>
                <span className={`benefit-icon icon-${index}`}>
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </Benefits>

        <Steps>
          <div className="section-heading">
            <span className="eyebrow">Simple à mettre en place</span>
            <h2>Ta vitrine en trois étapes.</h2>
            <p>Tu gardes la main sur ton activité et sur tes échanges clients.</p>
          </div>
          <div className="steps-grid">
            <article>
              <span className="step-number">01</span>
              <h3>Crée ton profil</h3>
              <p>Présente ton activité et indique où tu proposes tes plats.</p>
            </article>
            <article>
              <span className="step-number">02</span>
              <h3>Ajoute tes spécialités</h3>
              <p>Fais découvrir tes plats avec tes descriptions et tes photos.</p>
            </article>
            <article>
              <span className="step-number">03</span>
              <h3>Reçois des commandes</h3>
              <p>
                Consulte les commandes envoyées sur Nou Link et échange avec
                tes clients.
              </p>
            </article>
          </div>
          <div className="payment-note">
            <Check size={18} aria-hidden="true" />
            <p>
              Le client te règle directement avec les moyens que tu proposes.
              Nou Link n’encaisse pas le paiement des commandes : tu gardes la
              main.
            </p>
          </div>
        </Steps>

        <Pricing id="offre">
          <div className="pricing-copy">
            <span className="eyebrow">Un abonnement, une vitrine à toi</span>
            <h2>
              Mets ton activité
              <br />
              en lumière.
            </h2>
            <p>
              Présente tes spécialités aux personnes qui cherchent les saveurs
              {territory.locationLabel}. Ton profil rassemble tes informations,
              tes plats et tes photos.
            </p>
            <p className="pricing-note">
              L’abonnement Nou Link est distinct du paiement de tes commandes.
              Les commandes sont réglées directement entre toi et tes clients.
            </p>
          </div>
          <div className="pricing-options">
            <FreeYearAbonnementCard />
            <AbonnementCard />
          </div>
        </Pricing>

        <FinalSection>
          <div className="final-card">
            <span className="eyebrow">
              {territory.cuisinePhrase} a tant à partager
            </span>
            <h2>Fais découvrir tes spécialités sur Nou Link.</h2>
            <p>
              Crée ta vitrine et donne à tes plats un espace dédié pour être
              présentés en ligne.
            </p>
            <button onClick={() => navigate("/auth")}>
              Référencer mon activité <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </FinalSection>

        <LocationInfo>
          <MapPin size={15} aria-hidden="true" />
          <span>
            Le territoire détecté ou choisi est mémorisé dans un cookie pendant
            6 mois. Ta position GPS précise n’est pas enregistrée.
          </span>
        </LocationInfo>
      </main>
    </Page>
  );
};

export default TerritoryLandingPage;

const Page = styled.div`
  overflow: hidden;
  background: ${COLORS.Fond};
  color: ${COLORS.Texte};
  font-family: "Poppins", "Nunito", sans-serif;

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  button {
    font: inherit;
  }
`;

const Header = styled.header`
  position: relative;
  z-index: 2;
  display: flex;
  min-height: 76px;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 0 clamp(20px, 6vw, 88px);
  background: ${COLORS.black};

  .brand,
  .header-actions {
    display: flex;
    align-items: center;
  }

  .brand {
    gap: 10px;
    color: ${COLORS.white};
    font-size: 1.15rem;
    font-weight: 800;
    text-decoration: none;
  }

  .brand img {
    width: 38px;
    height: 38px;
  }

  .header-actions {
    gap: 18px;
  }

  .territory {
    color: ${COLORS.white};
    font-size: 0.84rem;
    font-weight: 700;
  }

  button {
    padding: 9px 13px;
    border: 1px solid rgba(253, 253, 253, 0.35);
    border-radius: 999px;
    background: transparent;
    color: rgba(253, 253, 253, 0.82);
    font-size: 0.74rem;
    cursor: pointer;
  }

  button:hover,
  button:focus-visible {
    border-color: ${COLORS.yellow};
    color: ${COLORS.yellow};
  }

  @media (max-width: 500px) {
    min-height: 68px;
    padding: 0 15px;

    .header-actions {
      gap: 9px;
    }

    .territory {
      display: none;
    }

    button {
      padding: 8px 10px;
      font-size: 0.68rem;
    }
  }
`;

const Hero = styled.section`
  position: relative;
  display: flex;
  min-height: min(760px, calc(100svh - 76px));
  align-items: center;
  overflow: hidden;
  padding: 70px clamp(22px, 8vw, 120px) 90px;
  background:
    radial-gradient(circle at 82% 18%, rgba(244, 211, 94, 0.17), transparent 25%),
    linear-gradient(115deg, #102d42 0%, ${COLORS.main} 54%, #176b71 100%);
  color: ${COLORS.white};

  &::before {
    position: absolute;
    right: -130px;
    bottom: -240px;
    width: 580px;
    height: 580px;
    border: 1px solid rgba(253, 253, 253, 0.12);
    border-radius: 50%;
    content: "";
  }

  .hero-inner {
    position: relative;
    z-index: 1;
    display: grid;
    width: min(1180px, 100%);
    margin: 0 auto;
    grid-template-columns: minmax(0, 1fr) minmax(300px, 0.78fr);
    align-items: center;
    gap: clamp(42px, 8vw, 100px);
  }

  .hero-copy {
    max-width: 650px;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: ${COLORS.yellow};
    font-size: 0.76rem;
    font-weight: 800;
    letter-spacing: 0.07em;
    text-transform: uppercase;
  }

  .eyebrow span {
    font-size: 1.25rem;
  }

  h1 {
    margin: 24px 0 18px;
    color: ${COLORS.white};
    font-family: Georgia, serif;
    font-size: clamp(2.8rem, 5.7vw, 5rem);
    letter-spacing: -0.055em;
    line-height: 1.04;
  }

  h1 em {
    color: ${COLORS.yellow};
    font-weight: 500;
  }

  .hero-copy > p {
    max-width: 580px;
    color: rgba(253, 253, 253, 0.84);
    font-size: 1rem;
    line-height: 1.8;
  }

  .hero-copy > .audience {
    color: rgba(253, 253, 253, 0.64);
    font-size: 0.83rem;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }

  .actions button,
  .final-card button {
    display: inline-flex;
    min-height: 51px;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 0 20px;
    border-radius: 999px;
    font-size: 0.88rem;
    font-weight: 800;
    cursor: pointer;
    transition:
      transform 0.2s ease,
      background 0.2s ease;
  }

  .actions button:hover,
  .final-card button:hover {
    transform: translateY(-2px);
  }

  .primary {
    border: 0;
    background: ${COLORS.yellow};
    color: ${COLORS.main};
  }

  .primary:hover {
    background: #ffe579;
  }

  .secondary {
    border: 1px solid rgba(253, 253, 253, 0.44);
    background: rgba(253, 253, 253, 0.06);
    color: ${COLORS.white};
  }

  .secondary:hover {
    background: rgba(253, 253, 253, 0.14);
  }

  .reassurance {
    display: flex;
    flex-wrap: wrap;
    gap: 16px 22px;
    margin-top: 26px;
    color: rgba(253, 253, 253, 0.72);
    font-size: 0.78rem;
  }

  .reassurance span {
    display: inline-flex;
    align-items: center;
    gap: 7px;
  }

  .reassurance svg {
    color: ${COLORS.yellow};
  }

  .hero-visual {
    position: relative;
    width: min(100%, 430px);
    justify-self: center;
    padding: 15px;
  }

  .image-wrap {
    position: relative;
    overflow: hidden;
    border: 7px solid rgba(253, 253, 253, 0.9);
    border-radius: 34px;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.3);
    transform: rotate(2deg);
  }

  .image-wrap::after {
    position: absolute;
    inset: 45% 0 0;
    background: linear-gradient(transparent, rgba(13, 35, 44, 0.48));
    content: "";
  }

  .image-wrap img {
    display: block;
    width: 100%;
    aspect-ratio: 0.86;
    object-fit: cover;
  }

  .profile-card {
    position: absolute;
    right: -20px;
    bottom: 56px;
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 14px;
    border: 1px solid rgba(223, 230, 233, 0.72);
    border-radius: 17px;
    background: ${COLORS.white};
    box-shadow: 0 15px 38px rgba(9, 29, 42, 0.25);
    color: ${COLORS.main};
  }

  .profile-icon {
    display: grid;
    width: 40px;
    height: 40px;
    flex: 0 0 auto;
    place-items: center;
    border-radius: 13px;
    background: rgba(39, 142, 165, 0.13);
    color: ${COLORS.second};
  }

  .profile-card strong,
  .profile-card small {
    display: block;
  }

  .profile-card strong {
    font-size: 0.82rem;
  }

  .profile-card small {
    margin-top: 3px;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.67rem;
  }

  .online-dot {
    width: 9px;
    height: 9px;
    margin-left: 4px;
    border-radius: 50%;
    background: ${COLORS.green};
    box-shadow: 0 0 0 4px rgba(33, 191, 115, 0.13);
  }

  .location-chip {
    position: absolute;
    top: 28px;
    left: -8px;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 11px 14px;
    border-radius: 999px;
    background: ${COLORS.yellow};
    box-shadow: 0 10px 24px rgba(9, 29, 42, 0.2);
    color: ${COLORS.main};
    font-size: 0.76rem;
    font-weight: 800;
  }

  .visual-orbit {
    position: absolute;
    z-index: -1;
    border: 1px solid rgba(244, 211, 94, 0.48);
    border-radius: 50%;
  }

  .orbit-one {
    inset: 0 20px 20px 0;
    transform: rotate(-8deg);
  }

  .orbit-two {
    inset: 28px -12px -10px 34px;
    border-color: rgba(253, 253, 253, 0.18);
    transform: rotate(7deg);
  }

  .scroll-cue {
    position: absolute;
    bottom: 25px;
    left: 50%;
    display: flex;
    align-items: center;
    gap: 8px;
    color: rgba(253, 253, 253, 0.72);
    font-size: 0.7rem;
    text-decoration: none;
    transform: translateX(-50%);
  }

  .scroll-cue span {
    color: ${COLORS.yellow};
    font-size: 1rem;
  }

  @media (max-width: 820px) {
    min-height: auto;
    padding: 68px 24px 78px;

    .hero-inner {
      grid-template-columns: 1fr;
      gap: 43px;
    }

    .hero-copy {
      margin: 0 auto;
      text-align: center;
    }

    .hero-copy > p {
      margin-right: auto;
      margin-left: auto;
    }

    .actions,
    .reassurance {
      justify-content: center;
    }

    .hero-visual {
      width: min(75%, 360px);
    }
  }

  @media (max-width: 480px) {
    padding: 54px 19px 72px;

    .eyebrow {
      justify-content: center;
      font-size: 0.65rem;
    }

    h1 {
      font-size: clamp(2.55rem, 12vw, 3.7rem);
    }

    .actions {
      flex-direction: column;
    }

    .actions button {
      width: 100%;
    }

    .hero-visual {
      width: calc(100% - 24px);
    }

    .profile-card {
      right: -15px;
      bottom: 38px;
      gap: 8px;
      padding: 10px;
    }

    .profile-card small {
      font-size: 0.6rem;
    }

    .location-chip {
      left: -9px;
      padding: 9px 11px;
      font-size: 0.68rem;
    }
  }
`;

const Benefits = styled.section`
  padding: 102px 24px;
  background: ${COLORS.Fond};

  .section-heading {
    max-width: 720px;
    margin: 0 auto 46px;
    text-align: center;
  }

  .eyebrow {
    color: ${COLORS.second};
    font-size: 0.73rem;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  h2 {
    margin: 15px 0 12px;
    color: ${COLORS.main};
    font-family: Georgia, serif;
    font-size: clamp(2.2rem, 4.7vw, 3.5rem);
    letter-spacing: -0.045em;
    line-height: 1.1;
  }

  h2 em {
    color: ${COLORS.second};
    font-weight: 500;
  }

  .section-heading > p {
    max-width: 600px;
    margin: 0 auto;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.95rem;
    line-height: 1.8;
  }

  .benefit-grid {
    display: grid;
    max-width: 1120px;
    margin: 0 auto;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
  }

  .benefit-card {
    padding: 28px;
    border: 1px solid ${COLORS.Bordure};
    border-radius: 21px;
    background: ${COLORS.Carte};
    box-shadow: 0 10px 30px rgba(31, 64, 104, 0.05);
  }

  .benefit-icon {
    display: grid;
    width: 48px;
    height: 48px;
    margin-bottom: 20px;
    place-items: center;
    border-radius: 15px;
    background: rgba(39, 142, 165, 0.12);
    color: ${COLORS.second};
  }

  .icon-1 {
    background: rgba(244, 211, 94, 0.2);
    color: ${COLORS.main};
  }

  .icon-2 {
    background: rgba(33, 191, 115, 0.12);
    color: ${COLORS.green};
  }

  h3 {
    margin: 0 0 9px;
    color: ${COLORS.main};
    font-size: 1.05rem;
  }

  .benefit-card p {
    margin: 0;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.87rem;
    line-height: 1.75;
  }

  @media (max-width: 760px) {
    padding: 78px 20px;

    .benefit-grid {
      max-width: 520px;
      grid-template-columns: 1fr;
    }

    .benefit-card {
      padding: 24px;
    }
  }
`;

const Steps = styled.section`
  padding: 96px 24px;
  background: ${COLORS.main};
  color: ${COLORS.white};

  .section-heading {
    max-width: 680px;
    margin: 0 auto 45px;
    text-align: center;
  }

  .eyebrow {
    color: ${COLORS.yellow};
    font-size: 0.73rem;
    font-weight: 800;
    letter-spacing: 0.13em;
    text-transform: uppercase;
  }

  h2 {
    margin: 14px 0 10px;
    color: ${COLORS.white};
    font-family: Georgia, serif;
    font-size: clamp(2.15rem, 4.5vw, 3.35rem);
    letter-spacing: -0.04em;
  }

  .section-heading > p {
    color: rgba(253, 253, 253, 0.7);
    font-size: 0.93rem;
  }

  .steps-grid {
    display: grid;
    max-width: 1060px;
    margin: 0 auto;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 17px;
  }

  .steps-grid article {
    padding: 25px;
    border: 1px solid rgba(253, 253, 253, 0.16);
    border-radius: 19px;
    background: rgba(253, 253, 253, 0.06);
  }

  .step-number {
    color: ${COLORS.yellow};
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 0.12em;
  }

  h3 {
    margin: 17px 0 8px;
    font-size: 1rem;
  }

  .steps-grid p {
    margin: 0;
    color: rgba(253, 253, 253, 0.69);
    font-size: 0.83rem;
    line-height: 1.7;
  }

  .payment-note {
    display: flex;
    max-width: 780px;
    align-items: flex-start;
    gap: 10px;
    margin: 28px auto 0;
    padding: 14px 17px;
    border: 1px solid rgba(244, 211, 94, 0.27);
    border-radius: 14px;
    background: rgba(244, 211, 94, 0.08);
  }

  .payment-note svg {
    flex: 0 0 auto;
    margin-top: 2px;
    color: ${COLORS.yellow};
  }

  .payment-note p {
    margin: 0;
    color: rgba(253, 253, 253, 0.8);
    font-size: 0.8rem;
    line-height: 1.65;
  }

  @media (max-width: 700px) {
    padding: 76px 20px;

    .steps-grid {
      max-width: 520px;
      grid-template-columns: 1fr;
    }
  }
`;

const Pricing = styled.section`
  display: grid;
  padding: 102px 24px;
  grid-template-columns: minmax(260px, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: clamp(32px, 5vw, 70px);
  max-width: 1280px;
  margin: 0 auto;

  .pricing-options {
    display: grid;
    min-width: 0;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
    gap: 16px;
  }

  .pricing-copy {
    max-width: 560px;
  }

  .eyebrow {
    color: ${COLORS.second};
    font-size: 0.73rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  h2 {
    margin: 17px 0 14px;
    color: ${COLORS.main};
    font-family: Georgia, serif;
    font-size: clamp(2.5rem, 5vw, 3.9rem);
    letter-spacing: -0.05em;
    line-height: 1.06;
  }

  .pricing-copy > p {
    color: ${COLORS.TexteSecondaire};
    font-size: 0.95rem;
    line-height: 1.8;
  }

  .pricing-copy > .pricing-note {
    margin-top: 21px;
    padding: 13px 15px;
    border-left: 3px solid ${COLORS.yellow};
    border-radius: 0 12px 12px 0;
    background: rgba(39, 142, 165, 0.07);
    font-size: 0.8rem;
  }

  @media (max-width: 900px) {
    padding: 78px 20px;
    grid-template-columns: 1fr;
    gap: 35px;
    max-width: 850px;

    .pricing-copy {
      text-align: center;
      margin: 0 auto;
    }

    .pricing-copy > .pricing-note {
      text-align: left;
    }
  }

  @media (max-width: 620px) {
    .pricing-options {
      grid-template-columns: 1fr;
      gap: 20px;
    }
  }
`;

const FinalSection = styled.section`
  padding: 40px 24px 80px;

  .final-card {
    max-width: 1050px;
    margin: 0 auto;
    padding: clamp(32px, 6vw, 64px);
    border-radius: 28px;
    background:
      radial-gradient(circle at 90% 15%, rgba(244, 211, 94, 0.2), transparent 30%),
      linear-gradient(120deg, ${COLORS.second}, ${COLORS.main});
    color: ${COLORS.white};
    text-align: center;
  }

  .eyebrow {
    color: ${COLORS.yellow};
    font-size: 0.71rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  h2 {
    max-width: 700px;
    margin: 14px auto 10px;
    font-family: Georgia, serif;
    font-size: clamp(2.1rem, 4.7vw, 3.4rem);
    letter-spacing: -0.04em;
    line-height: 1.1;
  }

  p {
    max-width: 590px;
    margin: 0 auto;
    color: rgba(253, 253, 253, 0.8);
    font-size: 0.91rem;
    line-height: 1.7;
  }

  button {
    margin-top: 23px;
    border: 0;
    background: ${COLORS.yellow};
    color: ${COLORS.main};
  }

  button:hover {
    background: #ffe579;
  }

  @media (max-width: 500px) {
    padding: 15px 18px 60px;

    button {
      width: 100%;
    }
  }
`;

const LocationInfo = styled.p`
  display: flex;
  max-width: 900px;
  align-items: flex-start;
  justify-content: center;
  gap: 8px;
  margin: 0 auto;
  padding: 0 20px 32px;
  color: ${COLORS.TexteSecondaire};
  font-size: 0.7rem;
  line-height: 1.5;
  text-align: center;

  svg {
    flex: 0 0 auto;
    color: ${COLORS.second};
  }
`;
