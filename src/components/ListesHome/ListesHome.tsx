import styled from "styled-components";
import One from "./One";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { Dynamic } from "../../Context/ContextDynamique";
import COLORS from "../../Styles/Styles";
import { useNavigate, useSearchParams } from "react-router-dom";
import Resto from "./Resto";
import LoadingBlue from "../Loading/LoadingBlue";
import { FormClient } from "../Refresh/DataDoc/Forms/FormClient";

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
  distanceKm?: number;
};
const ListesHome = ({
  saveur,
  radiusKm,
  setRadiusKm,
}: {
  saveur: string;
  radiusKm: number;
  setRadiusKm: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const [restaurants, setRestaurant] = useState<TypeDocProps[] | null>(null);
  const [getOne, setGetOne] = useState<TypeDocProps | null>(null);
  const [loading, setLoading] = useState(true);
  const [formClient, setFormClient] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const restaurantsSectionRef = useRef<HTMLDivElement>(null);

  const nav = useNavigate();
  const { ville } = Dynamic();
  const sharedRestaurantId = searchParams.get("restaurant");
  const visibleRestaurants = restaurants?.slice(0, MAX_GUEST_RESTAURANTS);
  // const [ville, setVille] = useState(""); // facultatif
  // const [saveur, setSaveur] = useState(""); // facultatif

  const fetchRestaurants = async (signal: AbortSignal) => {
    const city = ville.trim();
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (!sharedRestaurantId) {
        params.set("saveur", saveur.trim().toLowerCase());
        if (city) {
          params.set("ville", city.toLowerCase());
          params.set("rayon", String(radiusKm));
        }
      }
      const query = params.toString();
      const res = await axios({
        method: "get",
        url: `${import.meta.env.VITE_APP_API}restaurant/all${query ? `?${query}` : ""}`,
        withCredentials: true,
        signal,
      });
      if (Array.isArray(res.data)) {
        setRestaurant(res.data);
        if (sharedRestaurantId) {
          const sharedRestaurant = res.data.find(
            (restaurant: TypeDocProps) =>
              restaurant._id === sharedRestaurantId,
          );
          if (sharedRestaurant) {
            setGetOne(sharedRestaurant);
          } else {
            toast.info("Ce restaurant n’est plus disponible.");
            setSearchParams(
              (currentParams) => {
                const nextParams = new URLSearchParams(currentParams);
                nextParams.delete("restaurant");
                return nextParams;
              },
              { replace: true },
            );
          }
        }
      }
    } catch (error: unknown) {
      if (axios.isCancel(error)) {
        return;
      }

      console.log(error);

      console.error("Erreur lors de la récupération des restaurants :", error);
      setRestaurant([]);
      if (!(axios.isAxiosError(error) && error.response?.status === 404)) {
        toast.error("Oups, une erreur !");
      }
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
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
    const controller = new AbortController();
    void fetchRestaurants(controller.signal);
    if (getOne) {
      setGetOne(null);
    }

    return () => controller.abort();
  }, [ville, saveur, radiusKm, sharedRestaurantId]);

  useEffect(() => {
    if (sharedRestaurantId && getOne?._id === sharedRestaurantId) {
      restaurantsSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [getOne, sharedRestaurantId]);

  const shareRestaurant = async (id: string, name: string) => {
    const shareUrl = new URL("/home", window.location.origin);
    shareUrl.searchParams.set("restaurant", id);
    const url = shareUrl.toString();
    const shareData = {
      title: `${name} - Nou Link`,
      text: `Découvrez ${name} sur Nou Link.`,
      url,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        toast.success("Lien du restaurant copié.");
        return;
      }
      window.prompt("Copiez ce lien pour le partager :", url);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      console.error("Erreur lors du partage du restaurant :", error);
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(url);
          toast.success("Lien du restaurant copié.");
        } else {
          window.prompt("Copiez ce lien pour le partager :", url);
        }
      } catch (copyError) {
        console.error("Impossible de copier le lien du restaurant :", copyError);
        toast.error("Impossible de partager le lien du restaurant.");
      }
    }
  };
  return (
    <StyledListesHome>
      {loading ? (
        <div className="loading-blue">
          <LoadingBlue />
        </div>
      ) : (
        <>
          {!getOne && (
            <div className="legend-sub">
              {" "}
              <span className="legend-text">
                {ville.trim()
                  ? `Vendeurs à proximité de ${ville} (${radiusKm} km)`
                  : "Restaurants à découvrir"}
              </span>{" "}
              <button
                className="not-found"
                onClick={() => setFormClient((prev) => !prev)}
              >
                {formClient
                  ? "Fermer"
                  : ville.trim()
                    ? "Pas de vendeur à proximité ?"
                    : "Pas encore de restaurant ?"}
              </button>{" "}
            </div>
          )}
          {formClient && <FormClient />}
          <div className="list-one" ref={restaurantsSectionRef}>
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
                  distanceKm={resto.distanceKm}
                  deliveryAvailable={resto.deliveryAvailable}
                  id={resto._id}
                  actionClick={getOneById}
                  actionShare={shareRestaurant}
                />
              ))}
            {restaurants?.length === 0 && !getOne && (
              <div className="empty-restaurants">
                {ville.trim() && radiusKm < 50 && (
                  <button
                    type="button"
                    className="expand-radius"
                    onClick={() => setRadiusKm(50)}
                  >
                    Élargir à 50 km
                  </button>
                )}
                <p>
                  {ville.trim()
                    ? `Aucun vendeur trouvé dans un rayon de ${radiusKm} km autour de ${ville}.`
                    : "Aucun restaurant à afficher pour le moment."}
                </p>
              </div>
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
    scroll-margin-top: 24px;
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

      p {
        margin: 12px 0 0;
      }
    }
    .expand-radius {
      padding: 10px 16px;
      border: none;
      border-radius: 999px;
      background: ${COLORS.green};
      color: ${COLORS.white};
      font: inherit;
      font-weight: 700;
      cursor: pointer;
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
      box-sizing: border-box;
      width: 100%;
      padding: 4px 12px 12px;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }
  }
`;
