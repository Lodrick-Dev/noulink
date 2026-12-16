import styled from "styled-components";
import { useEffect, useRef, useState } from "react";
import COLORS from "../../Styles/Styles";
import { toast } from "react-toastify";
import axios from "axios";
import Loading from "../Loading/Loading";
import FormSpeciality from "./DataDoc/Forms/FormSpeciality";
import FormProfil from "./DataDoc/Forms/FormProfil";
import FormGalerie from "./DataDoc/Forms/FormGalerie";
import FormGlobale from "./DataDoc/Forms/FormGlobale";
import ManagerAccount from "./ManagerAccount";
import { Dynamic } from "../../Context/ContextDynamique";
// import SkeletonLoader from "../utils/SkeletonLoader";
import Resto from "../ListesHome/Resto";
import { getExpirationMessage } from "../utils/fonctions";
import { useNavigate } from "react-router-dom";
import { FormContactSocial } from "./DataDoc/Forms/FormContactSocial";
import { Admin } from "../Admin/Admin";
import { useAccount } from "../../Context/AccountContext";
import { ManageSpecialities } from "./DataDoc/Forms/ManagerSpecialities/ManageSpecialities";
import SellerWorkspace from "./SellerWorkspace";
import {
  ArrowUpRight,
  Eye,
  EyeOff,
  FileText,
  Fullscreen,
  LockKeyholeOpen,
  MapPin,
  Sparkles,
  Truck,
} from "lucide-react";
import type { TypeSpecialities } from "../ListesHome/ListesHome";
// import { ManageSpecialities } from "./DataDoc/Forms/ManagerSpecialities/ManageSpecialities";
// import Loading from "../utils/Loading";
export type TypeDocDashboard = {
  _id: string;
  createdAt: string;
  updatedAt: string;
  pseudo?: string;
  ville?: string;
  territoire?: string;
  saveur?: string;
  statut?: number;
  isPremium?: boolean;
  deliveryAvailable?: boolean;
  profil?: string;
  galerie?: string[];
  description?: string;
  speciality?: string[];
  premiumExpiresAt?: string;
  whatsapp?: string;
  instagram?: string;
  snapchat?: string;
  specialities?: TypeSpecialities[];
};
export type TypeGalerie = string;
export type TypeSpecility = string;
const Dashboard = ({
  setPopFacture,
}: {
  setPopFacture: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [id, setId] = useState("");
  const [imgProfilUploaded, setImgProfilUploaded] = useState<
    string | undefined
  >();
  const [restaurant, setRestaurant] = useState<TypeDocDashboard | null>(null);
  const [galerie, setGalerie] = useState<TypeGalerie[]>([]);
  const [speciality, setSpeciality] = useState<TypeSpecility[]>([]);
  const [callA, setCallA] = useState(false);
  const navigate = useNavigate();
  const { loadingUser, userAuth, setPopToPay, token, setIsPremium } = Dynamic();
  const { account, loadingAccount } = useAccount();
  //scroll preview :
  const previewRef = useRef<HTMLDivElement>(null);

  const handleScrollToPreview = () => {
    if (previewRef.current) {
      previewRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  //getOne on va prendre id de userAuth
  /* const getOne = async () => {
    if (!userAuth?.id) return toast.error("Un identifiant est nécessaire");
    try {
      const res = await axios({
        method: "get",
        url: `${import.meta.env.VITE_APP_API}restaurant/one/${userAuth?.id}`,
        withCredentials: true,
      });
      if (res.data) {
        setId(res.data.idsupabase);
        setImgProfilUploaded(res.data.profil);
        setRestaurant(res.data);
        setGalerie(res.data.galerie);
        setSpeciality(res.data.speciality);
        setIsPremium(res.data.isPremium);
      }
    } catch (error: any) {
      console.log(error);
      if (
        !error.response.data.error.includes("Aucun élément trouvé avec ce ID")
      ) {
        return toast.error("Un erreur est survenue");
      }
    }
  }; */

  //rendre le profil visbile ou pas
  const visibilityProfil = async () => {
    if (!restaurant?._id) return toast.error("Un identifiant est nécessaire");
    if (!token) return toast.error("Token absent");
    try {
      const res = await axios({
        method: "post",
        url: `${import.meta.env.VITE_APP_API}restaurant/visible/${
          restaurant?._id
        }`,
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data) {
        if (res.data.data) {
          setRestaurant(res.data.data);
        }
        return toast.success(res.data.message);
      }
    } catch (error: any) {
      console.log(error);
      if (error.response.data.message) {
        return toast.error(error.response.data.message);
      }
      return toast.error("Un erreur est survenue");
    }
  };

  const catchDateToDisplay = () => {
    if (account) {
      setId(account.idsupabase);
      setImgProfilUploaded(account.profil);
      setRestaurant(account);
      setGalerie(account.galerie);
      setSpeciality(account.speciality);
      setIsPremium(account.isPremium);
    }
  };

  //delivery
  const deliveryStatus = async () => {
    try {
      const res = await axios({
        method: "post",
        url: `${import.meta.env.VITE_APP_API}restaurant/delivery/${
          restaurant?._id
        }`,
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.data) {
        if (res.data.data) {
          setRestaurant(res.data.data);
        }
        return toast.success(res.data.message);
      }
    } catch (error: any) {
      console.log(error);
      if (error.response.data.message) {
        return toast.error(error.response.data.message);
      }
      return toast.error("Un erreur est survenue");
    }
  };

  //useffet
  useEffect(() => {
    if (!userAuth?.id) return;
    setId(userAuth.id);
    //getOne();
  }, [userAuth?.id, callA]);
  useEffect(() => {
    if (!loadingAccount) {
      catchDateToDisplay();
    }
  }, [loadingAccount]);

  const checkIfPayOrNot = async () => {
    const queryParams = new URLSearchParams(location.search);
    const status = queryParams.get("status");

    if (status === "succes") {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_APP_API}stripe/check-payment`,
          {
            withCredentials: true,
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (res.data.paid) {
          toast.success("Paiement confirmé !");
          navigate("/dashboard");
        } else {
          toast.error("Paiement non confirmé. Veuillez contacter le support.");
          navigate("/dashboard");
        }
      } catch (err) {
        console.error(err);
        toast.error("Erreur lors de la vérification du paiement.");
      }
    } else if (status === "cancel") {
      toast.warning("Paiement annulé ou non finalisé.");
      navigate("/dashboard");
    }
  };
  useEffect(() => {
    if (userAuth?.id) {
      checkIfPayOrNot();
    }
  }, [userAuth?.id]);
  return (
    <SellerWorkspace
      title={restaurant?.pseudo || "Mon établissement"}
      description="Gérez votre profil, votre carte et les informations visibles par vos clients."
    >
      <StyledDashboard>
        <section className="welcome-panel">
          <div className="welcome-copy">
            <span className="welcome-eyebrow">
              <Sparkles size={15} aria-hidden="true" />
              Vue d’ensemble
            </span>
            <h2>
              {restaurant?.pseudo
                ? `Bienvenue, ${restaurant.pseudo}`
                : "Bienvenue dans votre espace vendeur"}
            </h2>
            <p>
              Retrouvez ici les réglages essentiels de votre établissement et
              gardez votre fiche à jour.
            </p>
            <div className="login-email">
              <span>Email de connexion</span>
              <strong>{loadingUser ? <Loading /> : userAuth?.email}</strong>
            </div>
          </div>
          <div className="welcome-actions">
            <button
              type="button"
              className="button-secondary"
              onClick={handleScrollToPreview}
              disabled={!restaurant?._id}
            >
              <Fullscreen size={17} aria-hidden="true" />
              Aperçu public
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            {restaurant?.isPremium ? (
              <button
                type="button"
                className="button-secondary"
                onClick={() => setPopFacture(true)}
              >
                <FileText size={17} aria-hidden="true" />
                Mes factures
              </button>
            ) : (
              <button
                type="button"
                className="button-primary button-unlock"
                onClick={() => setPopToPay(true)}
              >
                <LockKeyholeOpen size={17} aria-hidden="true" />
                Débloquer mon profil
              </button>
            )}
          </div>
        </section>

        <div className="status-grid">
          <article className="status-card">
            <span className="status-icon premium-icon">
              <Sparkles size={19} aria-hidden="true" />
            </span>
            <div className="status-copy">
              <span className="status-label">Abonnement</span>
              <strong>{restaurant?.isPremium ? "Premium actif" : "À activer"}</strong>
              <small>
                {restaurant?.isPremium
                  ? getExpirationMessage(restaurant.premiumExpiresAt)
                  : "Activez votre profil pour le rendre visible."}
              </small>
            </div>
          </article>

          <article className="status-card">
            <span className="status-icon visibility-icon">
              {restaurant?.statut === 1 ? (
                <Eye size={19} aria-hidden="true" />
              ) : (
                <EyeOff size={19} aria-hidden="true" />
              )}
            </span>
            <div className="status-copy">
              <span className="status-label">Visibilité</span>
              <strong>
                {restaurant?.statut === 1 ? "Fiche visible" : "Fiche masquée"}
              </strong>
              <small>Contrôlez l’affichage de votre établissement.</small>
              <button
                type="button"
                className="status-action"
                onClick={() =>
                  restaurant?.isPremium
                    ? visibilityProfil()
                    : setPopToPay(true)
                }
                disabled={!restaurant?._id}
              >
                {restaurant?.isPremium
                  ? restaurant.statut === 1
                    ? "Masquer la fiche"
                    : "Afficher la fiche"
                  : "Voir les offres"}
              </button>
            </div>
          </article>

          <article className="status-card">
            <span className="status-icon delivery-icon">
              <Truck size={19} aria-hidden="true" />
            </span>
            <div className="status-copy">
              <span className="status-label">Livraison</span>
              <strong>
                {restaurant?.deliveryAvailable
                  ? "Disponible"
                  : "Retrait sur place"}
              </strong>
              <small>Modifiez le mode de service proposé aux clients.</small>
              <button
                type="button"
                className="status-action"
                onClick={deliveryStatus}
                disabled={!restaurant?._id}
              >
                {restaurant?.deliveryAvailable
                  ? "Désactiver la livraison"
                  : "Activer la livraison"}
              </button>
            </div>
          </article>

          <article className="status-card">
            <span className="status-icon location-icon">
              <MapPin size={19} aria-hidden="true" />
            </span>
            <div className="status-copy">
              <span className="status-label">Localisation</span>
              <strong>{restaurant?.ville || "Ville à renseigner"}</strong>
              <small>Ville et territoire enregistrés sur votre profil.</small>
            </div>
          </article>
        </div>

        <nav className="section-jumps" aria-label="Sections de l’établissement">
          <a href="#profil">Profil</a>
          <a href="#carte">Carte et spécialités</a>
          <a href="#contenu">Galerie et réseaux</a>
          <a href="#apercu">Aperçu public</a>
        </nav>

        <section className="editor-section" id="profil">
          <SectionHeading
            number="01"
            title="Profil de l’établissement"
            description="Présentez clairement votre activité et indiquez sa ville et son territoire."
          />
          <div className="profile-layout">
            <div className="profile-column">
              <div className="editor-card profile-photo-card">
                <div className="card-heading">
                  <h3>Photo de profil</h3>
                  <p>Une image qui aide les clients à vous reconnaître.</p>
                </div>
                <FormProfil
                  imgProfilUploaded={imgProfilUploaded}
                  email={userAuth?.email}
                  setCallA={setCallA}
                />
              </div>
              <div className="editor-card tag-card">
                <div className="card-heading">
                  <h3>Spécialités mises en avant</h3>
                  <p>Ajoutez jusqu’à 7 mots-clés à votre fiche.</p>
                </div>
                <FormSpeciality
                  speciality={speciality}
                  id={id}
                  setCallA={setCallA}
                />
              </div>
            </div>
            <div className="editor-card business-card">
              <div className="card-heading">
                <h3>Informations générales</h3>
                <p>Nom, localisation et description de votre établissement.</p>
              </div>
              <FormGlobale
                name={restaurant?.pseudo}
                saveur={restaurant?.saveur}
                villebase={restaurant?.ville}
                territoirebase={restaurant?.territoire}
                description={restaurant?.description}
                id={id}
                setCallA={setCallA}
                setRestaurant={setRestaurant}
              />
            </div>
          </div>
        </section>

        <section className="editor-section menu-section" id="carte">
          <ManageSpecialities />
        </section>

        <section className="editor-section" id="contenu">
          <SectionHeading
            number="02"
            title="Images et contact"
            description="Ajoutez des visuels et choisissez comment vos clients peuvent vous joindre."
          />
          <div className="content-layout">
            <div className="editor-card gallery-card">
              <div className="card-heading">
                <h3>Galerie photo</h3>
                <p>Jusqu’à 3 images pour mettre vos produits en valeur.</p>
              </div>
              <div className="gallery-form">
                <FormGalerie galerie={galerie} id={id} setCallA={setCallA} />
              </div>
            </div>
            <div className="editor-card contact-card">
              <div className="contact-form">
                <FormContactSocial
                  id={id}
                  whatsapp={restaurant?.whatsapp}
                  instagram={restaurant?.instagram}
                  snapchat={restaurant?.snapchat}
                  setRestaurant={setRestaurant}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="editor-section" id="apercu" ref={previewRef}>
          <SectionHeading
            number="03"
            title="Aperçu public"
            description="Voici la fiche telle que les clients la découvrent."
          />
          {id && restaurant?._id ? (
            <Resto
              variant="home"
              _id={restaurant._id}
              pseudo={restaurant.pseudo}
              ville={restaurant.ville}
              saveur={restaurant.saveur}
              profil={restaurant.profil}
              galerie={restaurant.galerie}
              description={restaurant.description}
              speciality={restaurant.speciality}
              specialities={restaurant.specialities}
              deliveryAvailable={restaurant.deliveryAvailable}
              whatsapp={restaurant.whatsapp}
              instagram={restaurant.instagram}
              snapchat={restaurant.snapchat}
              setGetOne={setRestaurant}
            />
          ) : (
            <div className="preview-placeholder">
              Votre aperçu sera disponible une fois votre profil chargé.
            </div>
          )}
        </section>

        {userAuth?.email === import.meta.env.VITE_EMAIL && (
          <section className="admin-section">
            <Admin />
          </section>
        )}

        <section className="account-section">
          <div className="card-heading">
            <h3>Compte et sécurité</h3>
            <p>Gérez votre session ou supprimez votre compte.</p>
          </div>
          <ManagerAccount />
        </section>
      </StyledDashboard>
    </SellerWorkspace>
  );
};

const SectionHeading = ({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) => (
  <div className="section-heading">
    <span>{number}</span>
    <div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  </div>
);

export default Dashboard;
const StyledDashboard = styled.div`
  display: flex;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  flex-direction: column;
  gap: 24px;
  color: ${COLORS.Texte};

  .welcome-panel {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 28px;
    padding: clamp(22px, 4vw, 36px);
    border: 1px solid #142c4d;
    border-radius: 22px;
    background:
      radial-gradient(circle at 95% 0%, rgba(39, 142, 165, 0.38), transparent 24rem),
      linear-gradient(120deg, #142c4d 0%, ${COLORS.main} 64%, #185d74 100%);
    box-shadow: 0 16px 36px rgba(20, 44, 77, 0.2);
  }

  .welcome-copy {
    min-width: 0;
  }

  .welcome-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: ${COLORS.yellow};
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 0.07em;
    text-transform: uppercase;
  }

  .welcome-copy h2 {
    margin: 12px 0 8px;
    color: ${COLORS.white};
    font-size: clamp(1.45rem, 3vw, 2rem);
    letter-spacing: -0.035em;
  }

  .welcome-copy > p {
    max-width: 620px;
    margin: 0;
    color: rgba(253, 253, 253, 0.82);
    line-height: 1.6;
  }

  .login-email {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 5px 10px;
    margin-top: 20px;
    font-size: 0.86rem;
  }

  .login-email span {
    color: rgba(253, 253, 253, 0.72);
  }

  .login-email strong {
    color: ${COLORS.white};
    font-weight: 700;
  }

  .welcome-actions {
    display: flex;
    flex: 0 0 auto;
    flex-direction: column;
    gap: 9px;
  }

  .welcome-actions button {
    display: inline-flex;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 0 15px;
    border: 1px solid ${COLORS.Bordure};
    border-radius: 11px;
    background: ${COLORS.Carte};
    color: ${COLORS.main};
    font: inherit;
    font-size: 0.87rem;
    font-weight: 700;
    white-space: nowrap;
    cursor: pointer;
    transition:
      transform 150ms ease,
      box-shadow 150ms ease,
      background-color 150ms ease;
  }

  .welcome-actions .button-primary {
    border-color: ${COLORS.yellow};
    background: ${COLORS.yellow};
    color: ${COLORS.main};
  }

  .welcome-actions .button-unlock {
    border: 2px solid #fff0a6;
    background: ${COLORS.yellow};
    color: ${COLORS.main};
    box-shadow: 0 0 0 3px rgba(244, 211, 94, 0.2), 0 8px 20px rgba(0, 0, 0, 0.18);
  }

  .welcome-actions .button-unlock:hover:not(:disabled) {
    background: #ffdf67;
    box-shadow: 0 0 0 4px rgba(244, 211, 94, 0.28), 0 10px 24px rgba(0, 0, 0, 0.22);
  }

  .welcome-actions button:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 5px 14px rgba(31, 64, 104, 0.13);
  }

  .welcome-actions button:focus-visible,
  .status-action:focus-visible,
  .section-jumps a:focus-visible {
    outline: 3px solid ${COLORS.yellow};
    outline-offset: 2px;
  }

  .welcome-actions button:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  .status-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
  }

  .status-card {
    display: flex;
    min-width: 0;
    min-height: 158px;
    align-items: flex-start;
    gap: 12px;
    padding: 18px;
    border: 1px solid #bdcbd9;
    border-top: 5px solid ${COLORS.main};
    border-radius: 17px;
    background: ${COLORS.Carte};
    box-shadow: 0 8px 20px rgba(31, 64, 104, 0.09);
  }

  .status-card:nth-child(1) {
    border-top-color: #b38700;
    background: linear-gradient(145deg, #fff5c9, #ffffff 78%);
  }

  .status-card:nth-child(2) {
    border-top-color: #147c95;
    background: linear-gradient(145deg, #e1f4f8, #ffffff 78%);
  }

  .status-card:nth-child(3) {
    border-top-color: #16834d;
    background: linear-gradient(145deg, #e3f7eb, #ffffff 78%);
  }

  .status-card:nth-child(4) {
    border-top-color: #395f9b;
    background: linear-gradient(145deg, #e8eefb, #ffffff 78%);
  }

  .status-icon {
    display: grid;
    width: 40px;
    height: 40px;
    flex: 0 0 auto;
    place-items: center;
    border-radius: 12px;
    background: ${COLORS.Fond};
    color: ${COLORS.main};
  }

  .premium-icon {
    background: rgba(244, 211, 94, 0.24);
    color: #806600;
  }

  .visibility-icon {
    background: rgba(39, 142, 165, 0.12);
    color: ${COLORS.second};
  }

  .delivery-icon {
    background: rgba(33, 191, 115, 0.12);
    color: #13834b;
  }

  .location-icon {
    background: rgba(31, 64, 104, 0.09);
  }

  .status-copy {
    display: flex;
    min-width: 0;
    flex: 1;
    flex-direction: column;
    align-items: flex-start;
  }

  .status-label {
    color: ${COLORS.TexteSecondaire};
    font-size: 0.76rem;
    font-weight: 700;
  }

  .status-copy strong {
    margin-top: 5px;
    color: ${COLORS.Texte};
    font-size: 1rem;
    overflow-wrap: anywhere;
  }

  .status-copy small {
    margin-top: 5px;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.76rem;
    line-height: 1.45;
  }

  .status-action {
    margin-top: 10px;
    padding: 8px 10px;
    border: 0;
    border-radius: 8px;
    background: ${COLORS.main};
    color: ${COLORS.white};
    font: inherit;
    font-size: 0.78rem;
    font-weight: 800;
    text-align: left;
    cursor: pointer;
  }

  .status-action:hover:not(:disabled) {
    background: #142c4d;
  }

  .status-action:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  .section-jumps {
    position: sticky;
    z-index: 2;
    top: 8px;
    display: flex;
    width: fit-content;
    max-width: 100%;
    flex-wrap: wrap;
    gap: 5px;
    padding: 5px;
    border: 1px solid ${COLORS.Bordure};
    border-radius: 13px;
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 6px 20px rgba(31, 64, 104, 0.07);
    backdrop-filter: blur(12px);
  }

  .section-jumps a {
    padding: 9px 12px;
    border-radius: 9px;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.82rem;
    font-weight: 700;
    text-decoration: none;
    transition:
      color 150ms ease,
      background-color 150ms ease;
  }

  .section-jumps a:hover {
    background: ${COLORS.Fond};
    color: ${COLORS.main};
  }

  .editor-section {
    width: 100%;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
    scroll-margin-top: 90px;
    padding: 24px;
    border: 1px solid #bdcbd9;
    border-radius: 21px;
    background: #e8eef5;
    box-shadow: 0 9px 24px rgba(31, 64, 104, 0.07);
  }

  .section-heading {
    display: flex;
    align-items: center;
    gap: 13px;
    margin-bottom: 20px;
    padding-bottom: 15px;
    border-bottom: 1px solid #bdcbd9;
  }

  .section-heading > span {
    display: grid;
    width: 38px;
    height: 38px;
    flex: 0 0 auto;
    place-items: center;
    border-radius: 12px;
    background: ${COLORS.main};
    color: ${COLORS.white};
    font-size: 0.78rem;
    font-weight: 800;
  }

  .section-heading h2 {
    margin: 0;
    color: ${COLORS.Texte};
    font-size: 1.35rem;
    letter-spacing: -0.025em;
  }

  .section-heading p {
    margin: 5px 0 0;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.9rem;
    line-height: 1.5;
  }

  .profile-layout {
    display: grid;
    width: 100%;
    min-width: 0;
    grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.4fr);
    align-items: start;
    gap: 16px;
  }

  .profile-column {
    display: flex;
    width: 100%;
    min-width: 0;
    max-width: 100%;
    flex-direction: column;
    gap: 16px;
  }

  .profile-layout > *,
  .content-layout > * {
    width: 100%;
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
  }

  .editor-card,
  .account-section {
    min-width: 0;
    padding: 20px;
    border: 1px solid #b9c8d8;
    border-radius: 17px;
    background: ${COLORS.Carte};
    box-shadow: 0 8px 20px rgba(31, 64, 104, 0.1);
  }

  .editor-card {
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  .profile-photo-card,
  .gallery-card {
    border-top: 5px solid ${COLORS.second};
  }

  .tag-card {
    border-top: 5px solid ${COLORS.green};
  }

  .business-card {
    border-top: 5px solid #b38700;
  }

  .contact-card {
    border-top: 5px solid ${COLORS.purple};
  }

  .card-heading {
    margin-bottom: 14px;
  }

  .card-heading h3 {
    margin: 0;
    color: ${COLORS.Texte};
    font-size: 1rem;
    font-weight: 800;
  }

  .card-heading p {
    margin: 5px 0 0;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.82rem;
    line-height: 1.45;
  }

  .profile-photo-card .profil-img {
    width: 100%;
    min-height: 0;
    margin: 0;
    padding: 12px 0 0;
    border-radius: 0;
    background: transparent;
  }

  .profile-photo-card .profil-img img {
    width: 112px;
    height: 112px;
    box-sizing: border-box;
    object-fit: cover;
    border: 1px solid ${COLORS.Bordure};
    border-radius: 20px;
    background: ${COLORS.Fond};
  }

  .profile-photo-card .profil-img span {
    width: auto;
    border: 0;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.82rem;
    font-weight: 600;
    opacity: 1;
  }

  .business-card {
    padding: 0;
    overflow: hidden;
  }

  .business-card > .card-heading {
    margin: 0;
    padding: 20px 20px 0;
  }

  .business-card > div:last-child {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 12px 20px 20px;
    border-radius: 0;
    background: transparent;
  }

  .tag-card > div:last-child {
    width: 100%;
    min-height: 0;
    max-height: none;
    margin: 0;
    border-radius: 0;
    background: transparent;
  }

  .content-layout {
    display: grid;
    width: 100%;
    min-width: 0;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: stretch;
    gap: 16px;
  }

  .gallery-card,
  .contact-card {
    overflow: hidden;
  }

  .gallery-form > div {
    width: 100%;
    box-sizing: border-box;
    padding-top: 12px;
  }

  .contact-card {
    padding: 0;
  }

  .contact-form > div {
    width: 100%;
    box-sizing: border-box;
    align-items: stretch;
    margin: 0;
    padding: 20px;
    border-radius: 17px;
    background: ${COLORS.Carte};
  }

  .contact-card .contact-form .title-social {
    margin: 0 0 16px;
    color: ${COLORS.Texte};
    font-size: 1rem;
    text-align: left;
  }

  .contact-card .contact-form .tel-n-what,
  .contact-card .contact-form .insta,
  .contact-card .contact-form .snap {
    width: 100%;
    margin: 0 0 14px;
  }

  .contact-card .contact-form .tel-n-what > .icon,
  .contact-card .contact-form .box-insta,
  .contact-card .contact-form .box-snap {
    align-items: center;
    gap: 8px;
    padding: 5px 8px;
    border: 1px solid ${COLORS.Bordure};
    border-radius: 10px;
    background: ${COLORS.Fond};
  }

  .contact-card .contact-form input {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    border: 0;
    background: transparent;
    color: ${COLORS.Texte};
    font: inherit;
  }

  .contact-card .contact-form .tel-n-what > .icon input,
  .contact-card .contact-form .box-insta input,
  .contact-card .contact-form .box-snap input {
    padding: 9px 4px;
    font-size: 0.9rem;
  }

  .contact-card .contact-form .tel-n-what > .icon .i:nth-child(4),
  .contact-card .contact-form .box-insta .i:nth-child(3),
  .contact-card .contact-form .box-snap .i:nth-child(3) {
    flex: 0 0 auto;
    margin: 0;
    padding: 6px;
    border-radius: 8px;
    background: ${COLORS.main};
    color: ${COLORS.white};
    box-shadow: none;
  }

  .contact-card .contact-form .tel-n-what label,
  .contact-card .contact-form .insta em,
  .contact-card .contact-form .snap em {
    color: ${COLORS.TexteSecondaire} !important;
    font-size: 0.75rem !important;
  }

  .contact-card .contact-form .tel-n-what > .icon .i:nth-child(1),
  .contact-card .contact-form .tel-n-what > .icon .i:nth-child(2),
  .contact-card .contact-form .box-insta .i:nth-child(1),
  .contact-card .contact-form .box-snap .i:nth-child(1) {
    flex: 0 0 auto;
    color: ${COLORS.second};
  }

  .preview-placeholder {
    padding: 20px;
    border: 1px solid #b9c8d8;
    border-radius: 17px;
    background: ${COLORS.Carte};
    box-shadow: 0 8px 20px rgba(31, 64, 104, 0.1);
  }

  .preview-placeholder {
    color: ${COLORS.TexteSecondaire};
  }

  .menu-section > section {
    border: 1px solid #b9c8d8;
    border-radius: 17px;
    background: ${COLORS.Carte};
    box-shadow: 0 8px 20px rgba(31, 64, 104, 0.1);
  }

  .account-section {
    padding: 22px;
    border-top: 5px solid ${COLORS.red};
  }

  .account-section > .card-heading {
    margin-bottom: 10px;
  }

  .account-section > div:last-child {
    margin: 0;
    padding: 14px 0 0;
    border-top: 1px solid ${COLORS.Bordure};
  }

  .account-section .delete-btn-compte,
  .account-section .logout {
    min-height: 40px;
    box-sizing: border-box;
    margin: 0 8px 0 0;
    padding: 10px 14px;
    border: 0;
    border-radius: 9px;
    font: inherit;
    font-size: 0.85rem;
    font-weight: 700;
  }

  .account-section .logout {
    background: ${COLORS.main};
  }

  .admin-section {
    overflow: hidden;
    border: 1px solid #b9c8d8;
    border-radius: 16px;
    background: ${COLORS.Carte};
    box-shadow: 0 8px 20px rgba(31, 64, 104, 0.1);
  }

  @media screen and (max-width: 1000px) {
    .status-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .profile-layout {
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    }
  }

  @media screen and (max-width: 700px) {
    .welcome-panel {
      align-items: stretch;
      flex-direction: column;
    }

    .welcome-actions {
      flex-direction: row;
      flex-wrap: wrap;
    }

    .profile-layout,
    .content-layout {
      grid-template-columns: minmax(0, 1fr);
    }

    .section-jumps {
      position: static;
      width: 100%;
      box-sizing: border-box;
      flex-wrap: nowrap;
      overflow-x: auto;
    }

    .section-jumps a {
      flex: 0 0 auto;
    }
  }

  @media screen and (max-width: 480px) {
    gap: 18px;

    .welcome-panel {
      padding: 20px;
      border-radius: 17px;
    }

    .welcome-actions {
      flex-direction: column;
      align-items: stretch;
    }

    .status-grid {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .status-card {
      min-height: 0;
      padding: 15px;
    }

    .editor-card,
    .account-section {
      padding: 16px;
      border-radius: 14px;
    }

    .editor-section {
      padding: 12px;
      border-radius: 16px;
    }

    .menu-section > section {
      width: 100%;
      max-width: 100%;
      min-width: 0;
      padding: 12px;
    }

    .business-card {
      padding: 0;
    }

    .business-card > .card-heading {
      padding: 16px 16px 0;
    }

    .business-card > div:last-child {
      padding: 10px 16px 16px;
    }

    .contact-card {
      padding: 0;
    }

    .contact-form > div {
      padding: 16px;
    }

    .section-heading h2 {
      font-size: 1.15rem;
    }

    .section-heading p {
      font-size: 0.82rem;
    }
  }
`;
