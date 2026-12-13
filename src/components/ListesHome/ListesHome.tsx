import styled from "styled-components";
import One from "./One";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { Dynamic } from "../../Context/ContextDynamique";
import COLORS from "../../Styles/Styles";
import { useNavigate } from "react-router-dom";
import Resto from "./Resto";
import LoadingBlue from "../Loading/LoadingBlue";
import { FormClient } from "../Refresh/DataDoc/Forms/FormClient";
import type { RegionCode } from "../../Home/LandingPageV2/territories";

const MAX_GUEST_RESTAURANTS = 30;

export type TypeSpecialities = {
  id: string;
  name: string;
  price: number;
  description: string;
  available: boolean;
  image: string;
};
export type TypeDocProps = {
  _id: string;
  createdAt: string;
  updatedAt: string;
  pseudo?: string;
  ville?: string;
  saveur?: string;
  profil?: string;
  galerie?: string[];
  description?: string;
  deliveryAvailable?: boolean;
  speciality?: string[];
  specialities?: TypeSpecialities[];
  whatsapp?: string;
  instagram?: string;
  snapchat?: string;
};
const ListesHome = ({
  saveur,
  territoire,
}: {
  saveur: string;
  territoire: RegionCode | "";
}) => {
  const [restaurants, setRestaurant] = useState<TypeDocProps[] | null>(null);
  const [getOne, setGetOne] = useState<TypeDocProps | null>(null);
  const [loading, setLoading] = useState(true);
  const [formClient, setFormClient] = useState(false);

  const nav = useNavigate();
  const { ville } = Dynamic();
  const visibleRestaurants = restaurants?.slice(0, MAX_GUEST_RESTAURANTS);
  // const [ville, setVille] = useState(""); // facultatif
  // const [saveur, setSaveur] = useState(""); // facultatif

  const fetchRestaurants = async () => {
    const city = ville.trim();
    if (!territoire && city) {
      setRestaurant([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams({
        saveur: saveur.trim().toLowerCase(),
      });
      if (territoire) {
        params.set("territoire", territoire);
      }
      if (city) {
        params.set("ville", city.toLowerCase());
      }
      const res = await axios({
        method: "get",
        url: `${import.meta.env.VITE_APP_API}restaurant/all?${params.toString()}`,
        withCredentials: true,
      });
      if (res.data) {
        setRestaurant(res.data);
      }
    } catch (error: unknown) {
      console.log(error);

      console.error("Erreur lors de la récupération des restaurants :", error);
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        setRestaurant([]);
      } else {
        toast.error("Oups, une erreur !");
      }
    } finally {
      setLoading(false); // fin du chargement
    }
  };

  const getOneById = (id: string) => {
    if (restaurants) {
      for (const resto of restaurants) {
        if (resto._id === id) {
          setGetOne(resto);
          window.gtag?.("event", "restaurantOpen", {
            restaurant_id: resto._id,
          });
          break; // On arrête la boucle dès qu'on a trouvé
        }
      }
    }
  };

  useEffect(() => {
    fetchRestaurants();
    if (getOne) {
      setGetOne(null);
    }
  }, [ville, saveur, territoire]);
  return (
    <StyledListesHome>
      {loading ? (
        <div className="loading-blue">
          <LoadingBlue />
        </div>
      ) : !territoire && ville.trim() ? (
        <p className="select-city">
          {ville.trim()
            ? `Choisis le territoire de ${ville} pour afficher les restaurants correspondants.`
            : "Saisis ta ville, puis choisis ton territoire pour découvrir les restaurants à proximité."}
        </p>
      ) : (
        <>
          {!getOne && (
            <div className="legend-sub">
              {" "}
              <span className="legend-text">
                {ville.trim()
                  ? `Restaurants à ${ville}`
                  : territoire
                    ? "Restaurants du territoire"
                    : "Restaurants à découvrir"}
              </span>{" "}
              <button
                className="not-found"
                onClick={() => setFormClient((prev) => !prev)}
              >
                {formClient
                  ? "Fermer"
                  : ville.trim()
                    ? "Pas de vendeur dans ta ville ?"
                    : territoire
                      ? "Pas de vendeur dans ce territoire ?"
                      : "Pas encore de restaurant ?"}
              </button>{" "}
            </div>
          )}
          {formClient && <FormClient />}
          <div className="list-one">
            {getOne && (
              <Resto
                variant="home"
                _id={getOne._id}
                pseudo={getOne.pseudo}
                ville={getOne.ville}
                saveur={getOne.saveur}
                profil={getOne.profil}
                galerie={getOne.galerie}
                description={getOne.description}
                speciality={getOne.speciality}
                whatsapp={getOne.whatsapp}
                instagram={getOne.instagram}
                snapchat={getOne.snapchat}
                deliveryAvailable={getOne.deliveryAvailable}
                setGetOne={setGetOne}
                specialities={getOne.specialities && getOne.specialities}
              />
            )}
            {visibleRestaurants &&
              visibleRestaurants.length > 0 &&
              !getOne &&
              visibleRestaurants.map((resto) => (
                <One
                  key={resto._id}
                  profil={resto.profil}
                  name={resto.pseudo}
                  saveur={resto.saveur}
                  localisation={resto.ville}
                  id={resto._id}
                  actionClick={getOneById}
                />
              ))}
            {restaurants?.length === 0 && !getOne && (
              <p className="empty-restaurants">
                {territoire
                  ? `Aucun restaurant ne correspond à cette recherche. Les établissements doivent renseigner leur territoire pour apparaître ici.`
                  : "Aucun restaurant à afficher pour le moment."}
              </p>
            )}
            {restaurants && restaurants.length < 0 && !getOne && (
              <button onClick={() => nav("/inscription")}>Commencer</button>
            )}
          </div>
        </>
      )}
    </StyledListesHome>
  );
};

export default ListesHome;
const StyledListesHome = styled.section`
  padding: 5px 20px;
  display: flex;
  flex-direction: column;
  .loading-blue {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .legend-sub {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    span {
      font-size: 0.9em;
    }
    .not-found {
      background: ${COLORS.green};
      color: ${COLORS.white};
      box-shadow: 1px 1px 5px ${COLORS.green};
      padding: 5px 10px;
      border-radius: 5px;
      cursor: pointer;
      transition: 1s;
      animation: pulseShadow 2.8s 1.8s infinite;
      transition:
        transform 0.2s,
        box-shadow 0.2s;
      text-decoration: none;
      border: none;
    }
    @keyframes pulseShadow {
      0%,
      100% {
        box-shadow: 0 0 0 0 rgba(94, 244, 94, 0.5);
      }
      50% {
        box-shadow: 0 0 0 16px rgba(94, 244, 94, 0);
      }
    }
  }
  .list-one {
    display: flex;
    justify-content: center;
    align-items: stretch;
    flex-wrap: wrap;
    gap: 18px;
    padding: 20px;

    > button:not(.restaurant-card) {
      padding: 5px 25px;
      border: none;
      outline: none;
      border-radius: 5px;
      margin: 10px auto;
      background: ${COLORS.green};
      color: ${COLORS.white};
      box-shadow: 1px 1px 5px ${COLORS.green};
      transition: 1s;
    }
    .select-city {
      padding: 18px;
      color: ${COLORS.main};
      text-align: center;
    }
    .empty-restaurants {
      flex-basis: 100%;
      margin: 0;
      padding: 20px;
      color: ${COLORS.TexteSecondaire};
      text-align: center;
    }
    > button:not(.restaurant-card):hover {
      transition: 1s;
      transform: scale(1.1);
      background: ${COLORS.yellow};
    }
  }
  @media screen and (max-width: 450px) {
    padding: 10px 5px;
    .list-one {
      padding: 0px;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }
  }
`;
