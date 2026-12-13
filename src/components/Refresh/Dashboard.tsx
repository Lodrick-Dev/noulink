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
import {
  Eye,
  EyeOff,
  FileText,
  Fullscreen,
  LockKeyholeOpen,
} from "lucide-react";
import { getExpirationMessage } from "../utils/fonctions";
import { useNavigate } from "react-router-dom";
import { FormContactSocial } from "./DataDoc/Forms/FormContactSocial";
import { Admin } from "../Admin/Admin";
import { useAccount } from "../../Context/AccountContext";
import { ManageSpecialities } from "./DataDoc/Forms/ManagerSpecialities/ManageSpecialities";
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
            params: { userId: userAuth?.id },
            withCredentials: true,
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
  const eyesIcons = () => {
    return restaurant?.statut === 1 ? (
      <Eye
        className="visible-public"
        size={40}
        onClick={() => visibilityProfil()}
      />
    ) : (
      <EyeOff
        className="visible-public"
        size={40}
        onClick={() => visibilityProfil()}
      />
    );
  };
  const checkIfAllreadyPayed = () => {
    if (restaurant?.isPremium) {
      return null;
    } else {
      return (
        <LockKeyholeOpen
          className="i-pay"
          onClick={() => setPopToPay(true)}
          size={40}
        />
      );
    }
  };
  useEffect(() => {
    if (userAuth?.id) {
      checkIfPayOrNot();
    }
  }, [userAuth?.id]);
  return (
    <StyledDashboard>
      <h3>Votre compte</h3>
      <div className="the-forms">
        <span className="email">
          Votre email (non public) :{" "}
          {loadingUser ? <Loading /> : userAuth?.email}
        </span>
        <span className="visible">
          Bloqué :{" "}
          {!restaurant?.isPremium
            ? "Oui. Débloquez votre compte en cliquant sur le cadenas"
            : "Non"}
        </span>
        <span className="visible">
          Visible : {restaurant?.statut === 1 ? "Oui" : "Non"}
        </span>
        <span className="visible">
          <em className="delivery" onClick={() => deliveryStatus()}>
            Livraison : {restaurant?.deliveryAvailable ? "Oui" : "Non"}
          </em>
        </span>
        {restaurant?.isPremium && (
          <span className="info-date">
            {getExpirationMessage(restaurant?.premiumExpiresAt)}
          </span>
        )}
        {restaurant?._id && (
          <div className="preview">
            <Fullscreen
              className="i"
              onClick={handleScrollToPreview}
              size={40}
            />
            {/* <LockKeyholeOpen
              className="i-pay"
              onClick={() => setPopToPay(true)}
              size={40}
            /> */}
            {checkIfAllreadyPayed()}
            {restaurant?.isPremium && eyesIcons()}
            {restaurant?.isPremium && (
              <div className="facture-i">
                <FileText
                  className="i-fact"
                  size={40}
                  onClick={() => setPopFacture(true)}
                />
                <em>Facture</em>
              </div>
            )}
          </div>
        )}

        {/* <SkeletonLoader /> */}
        <FormProfil
          imgProfilUploaded={imgProfilUploaded}
          email={userAuth?.email}
          setCallA={setCallA}
        />
        <FormSpeciality speciality={speciality} id={id} setCallA={setCallA} />
        <FormGalerie galerie={galerie} id={id} setCallA={setCallA} />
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
        <FormContactSocial
          id={id}
          whatsapp={restaurant?.whatsapp}
          instagram={restaurant?.instagram}
          snapchat={restaurant?.snapchat}
          setRestaurant={setRestaurant}
        />
        <ManageSpecialities />
        {userAuth?.email === import.meta.env.VITE_EMAIL && <Admin />}
      </div>
      {id && restaurant?._id && (
        <div className="box-preview" ref={previewRef}>
          <p>Apperçu</p>
          <Resto
            _id={restaurant?._id}
            pseudo={restaurant?.pseudo}
            ville={restaurant?.ville}
            saveur={restaurant?.saveur}
            profil={restaurant?.profil}
            galerie={restaurant?.galerie}
            description={restaurant?.description}
            speciality={restaurant?.speciality}
            whatsapp={restaurant?.whatsapp}
            instagram={restaurant?.instagram}
            snapchat={restaurant?.snapchat}
            setGetOne={setRestaurant}
          />
        </div>
      )}
      <ManagerAccount />
    </StyledDashboard>
  );
};

export default Dashboard;
const StyledDashboard = styled.section`
  display: flex;
  flex-direction: column;
  background: ${COLORS.white};
  padding: 50px 0px;
  h3 {
    text-align: center;
    font-size: 2.8em;
  }
  .the-forms {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-evenly;
    align-items: center;
    width: 80%;
    margin: 0px auto;
    .email {
      width: 100%;
      display: flex;
      opacity: 0.5;
      margin-bottom: 0px;
      font-size: 0.8em;
      align-items: center;
    }
    .visible {
      width: 100%;
      display: flex;
      opacity: 0.5;
      font-size: 0.8em;
      .delivery {
        background: ${COLORS.green};
        color: ${COLORS.white};
        border-radius: 5px;
        padding: 3px 10px 5px 0px;
        margin-bottom: 10px;
        color: ${COLORS.black};
        cursor: pointer;
        text-decoration: underline;
      }
    }
    .info-date {
      width: 100%;
      display: flex;
      opacity: 0.5;
      font-size: 0.8em;
    }
    .preview {
      width: 100%;
      display: flex;
      justify-content: flex-start;
      margin-bottom: 5px;
      .i {
        cursor: pointer;
        color: ${COLORS.main};
        border-bottom: solid 1px ${COLORS.main};
        padding: 3px;
        margin-right: 50px;
      }
      .facture-i {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        margin-left: 50px;

        em {
          font-size: 0.7em;
          color: ${COLORS.green};
        }
        .i-fact {
          cursor: pointer;
          color: ${COLORS.green};
          border: solid 2px ${COLORS.green};
          padding: 3px;
          border-radius: 5px;
        }
      }
      .i-pay {
        padding: 3px;
        cursor: pointer;
        color: ${COLORS.green};
        /* border-bottom: solid 1px ${COLORS.green}; */
        margin-right: 50px;
        display: inline-block;
        transform-origin: top center;
        animation: bellShake 2s ease-in-out infinite;
        /* box-shadow: 0 0 5px ${COLORS.green};
        transition: 0.3s ease; */
        /* filter: drop-shadow(0 0 5px ${COLORS.green}); */
      }
      .i-pay::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: -1px;
        width: 100%;
        height: 1px;
        background: ${COLORS.green};

        box-shadow:
          0 0 5px ${COLORS.green},
          0 0 10px ${COLORS.green},
          0 0 15px ${COLORS.green};

        animation: glowBorder 1.5s ease-in-out infinite alternate;
      }

      /* effet secousse cloche */
      @keyframes bellShake {
        0% {
          transform: rotate(0deg);
        }

        10% {
          transform: rotate(15deg);
        }

        20% {
          transform: rotate(-12deg);
        }

        30% {
          transform: rotate(10deg);
        }

        40% {
          transform: rotate(-8deg);
        }

        50% {
          transform: rotate(5deg);
        }

        60%,
        100% {
          transform: rotate(0deg);
        }
      }

      /* effet glow */
      @keyframes glowBorder {
        from {
          opacity: 0.5;
          box-shadow:
            0 0 5px ${COLORS.green},
            0 0 10px ${COLORS.green};
        }

        to {
          opacity: 1;
          box-shadow:
            0 0 10px ${COLORS.green},
            0 0 20px ${COLORS.green},
            0 0 30px ${COLORS.green};
        }
      }
      .visible-public {
        padding: 3px;
        cursor: pointer;
        color: ${COLORS.yellow};
        border-bottom: solid 1px ${COLORS.yellow};
      }
    }
  }
  .box-preview {
    width: 100%;
    padding: 20px;
    margin-top: 20px;
    border-top: solid 3px ${COLORS.grey};
  }
  @media screen and (max-width: 450px) {
    .the-forms {
      width: 100%;
      .email,
      .visible {
        padding-left: 5px;
        font-size: 0.7em;
      }
      .preview {
        justify-content: center;
      }
    }
  }
`;
