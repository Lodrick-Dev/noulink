import styled from "styled-components";
import COLORS from "../../Styles/Styles";
import { User } from "lucide-react";
import { useEffect, useState } from "react";
import { LoadingHorizontal } from "../Loading/LoadingHorizontal";
import { toast } from "react-toastify";
import { Dynamic } from "../../Context/ContextDynamique";
import axios from "axios";
import { useAccount } from "../../Context/AccountContext";
import { capitalizeFirstLetter } from "../utils/fonctions";
import {
  getStoredRegionCode,
  isRegionCode,
  REGION_OPTIONS,
  type RegionCode,
} from "../../Home/LandingPageV2/territories";

export const FormInfoCustomer = () => {
  const [sending, setSending] = useState(false);
  const [pseudo, setPseudo] = useState("");
  const [city, setCity] = useState("");
  const [territoire, setTerritoire] = useState<RegionCode | "">(
    getStoredRegionCode(),
  );
  const [adresse, setAdresse] = useState("");
  const [contact, setContact] = useState("");
  const { token } = Dynamic();
  const { account, getAccount } = useAccount();
  const saveInfo = async () => {
    if (!city.trim() || !territoire) {
      toast.error("Renseignez votre ville et votre territoire.");
      return;
    }

    setSending(true);
    try {
      const res = await axios({
        method: "post",
        url: `${import.meta.env.VITE_APP_API}customer/update-customer`,
        withCredentials: true,
        data: {
          pseudo: pseudo,
          ville: city,
          territoire,
          road: adresse,
          contact,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.data) {
        if (res.data.success) {
          toast.success(res.data.success);
          setPseudo("");
          setCity("");
          setAdresse("");
          setContact("");
          getAccount();
        }
      }
    } catch (error: any) {
      console.log("Erreur complète :", error);

      if (error.response) {
        // Erreur envoyée par ton API (400, 401, 500...)
        console.log("Status :", error.response.status);
        console.log("Data backend :", error.response.data);

        toast.error(
          error.response.data?.message ||
            "Erreur serveur lors de la mise à jour du profil",
        );
      } else if (error.request) {
        // La requête est partie mais aucune réponse
        console.log("Pas de réponse du serveur :", error.request);

        toast.error("Le serveur ne répond pas");
      } else {
        // Erreur côté configuration Axios
        console.log("Erreur Axios :", error.message);

        toast.error(error.message);
      }
    } finally {
      setSending(false);
    }
  };
  useEffect(() => {
    if (token) {
      if (account) {
        if (account.pseudo) {
          setPseudo(capitalizeFirstLetter(account.pseudo));
        }
        if (account.ville) {
          setCity(capitalizeFirstLetter(account.ville));
        }
        setTerritoire(
          isRegionCode(account.territoire)
            ? account.territoire
            : getStoredRegionCode(),
        );
        if (account.road) {
          setAdresse(capitalizeFirstLetter(account.road));
        }
        if (account.contact) {
          setContact(account.contact);
        }
      }
    }
  }, [token, account]);
  return (
    <StyledFormInfoCustomer>
      <div className="sous-box">
        <h2>
          <User size={20} />
          Mon profil
        </h2>
        <strong>Pour la livraison</strong>
        <div className="field">
          <label>Pseudo</label>
          <input
            value={pseudo ? pseudo : ""}
            placeholder="Nom prénom"
            onChange={(e) => setPseudo(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="customer-territory">Territoire pour les commandes</label>
          <select
            id="customer-territory"
            value={territoire}
            onChange={(event) => {
              const value = event.target.value;
              if (value === "" || isRegionCode(value)) {
                setTerritoire(value);
              }
            }}
            required
          >
            <option value="">Choisir un territoire</option>
            {REGION_OPTIONS.map(({ code, name }) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="customer-city">Ville pour les commandes</label>
          <input
            id="customer-city"
            placeholder="Ville"
            value={city ? city : ""}
            onChange={(e) => setCity(e.target.value)}
          />
          <small className="city-order-rule">
            Les commandes sont limitées aux restaurants de cette ville et de ce
            territoire.
          </small>
        </div>

        <div className="field">
          <label>Adresse</label>
          <input
            placeholder="Adresse"
            value={adresse ? adresse : ""}
            onChange={(e) => setAdresse(e.target.value)}
          />
        </div>
        <div className="field">
          <label>Contact</label>
          <input
            type="tel"
            placeholder="Numéro de téléphone"
            value={contact ? contact : ""}
            onChange={(e) => setContact(e.target.value)}
          />
        </div>
        {adresse && city && (
          <div className="location">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${account.road}, ${account.ville}`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Voir l'emplacement
            </a>
          </div>
        )}
        {sending ? (
          <LoadingHorizontal />
        ) : (
          <button onClick={saveInfo}>Enregistrer</button>
        )}
      </div>
    </StyledFormInfoCustomer>
  );
};
const StyledFormInfoCustomer = styled.div`
  width: 100%;
  .sous-box {
    background: ${COLORS.white};
    border-radius: 18px;
    padding: 25px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.06);
    h2 {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 25px;
      color: ${COLORS.main};
    }
    strong {
      display: block;
      text-align: center;
    }
    .field {
      display: flex;
      flex-direction: column;
      margin-bottom: 20px;

      label {
        font-weight: 600;
        margin-bottom: 8px;
        color: ${COLORS.black};
      }

      .city-order-rule {
        margin-top: 7px;
        color: ${COLORS.TexteSecondaire};
        font-size: 0.8rem;
        line-height: 1.4;
      }

      input,
      select {
        border: 1px solid ${COLORS.grey};
        border-radius: 10px;
        padding: 14px;
        outline: none;
        font-size: 15px;

        &:focus {
          border-color: ${COLORS.second};
        }
      }
    }
    button {
      border: none;
      cursor: pointer;
      background: ${COLORS.green};
      color: white;
      padding: 14px 24px;
      border-radius: 10px;
      font-weight: bold;

      &:hover {
        opacity: 0.9;
      }

      @media screen and (max-width: 450px) {
        width: 100%;
      }
    }
    .location {
      margin-bottom: 10px;
      text-align: center;
    }
  }
  @media screen and (max-width: 450px) {
    width: 100%;
    margin: 0px auto;
  }
`;
