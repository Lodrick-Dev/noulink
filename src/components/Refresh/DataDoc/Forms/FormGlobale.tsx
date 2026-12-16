import styled from "styled-components";
import COLORS from "../../../../Styles/Styles";
import {
  capitalizeFirstLetter,
  normalizeString,
} from "../../../utils/fonctions";
import { useEffect, useState } from "react";
import { Dynamic } from "../../../../Context/ContextDynamique";
import { useAccount } from "../../../../Context/AccountContext";
import { toast } from "react-toastify";
import type { TypeDocDashboard } from "../../Dashboard";
import axios from "axios";
import { supabase } from "../../../utils/supabaseClient";
import Loading from "../../../Loading/Loading";
import {
  getStoredRegionCode,
  isRegionCode,
  REGION_OPTIONS,
  type RegionCode,
} from "../../../../Home/LandingPageV2/territories";
type TypeProps = {
  name: string | undefined;
  saveur: string | undefined;
  villebase: string | undefined;
  territoirebase: string | undefined;
  description: string | undefined;
  id: string;
  setCallA: React.Dispatch<React.SetStateAction<boolean>>;
  setRestaurant: React.Dispatch<React.SetStateAction<TypeDocDashboard | null>>;
};
const FormGlobale = ({
  name,
  saveur,
  villebase,
  territoirebase,
  description,
  id,
  setCallA,
  setRestaurant,
}: TypeProps) => {
  const { token } = Dynamic();
  const { updateAccount } = useAccount();
  const [updating, setUpdating] = useState(false);
  const [updatePseudo, setUpdatePseudo] = useState("");
  const [updateSaveur, setUpdateSaveur] = useState("");
  const [updateVille, setUpdateVille] = useState(villebase ?? "");
  const [updateTerritoire, setUpdateTerritoire] = useState<RegionCode | "">(
    isRegionCode(territoirebase)
      ? territoirebase
      : getStoredRegionCode(),
  );
  const [updateDescription, setUpdateDescription] = useState("");

  useEffect(() => {
    setUpdateVille(villebase ?? "");
    setUpdateTerritoire(
      isRegionCode(territoirebase)
        ? territoirebase
        : getStoredRegionCode(),
    );
  }, [villebase, territoirebase]);

  //before we save pseudo to supabase:
  const updatePseudoSupaBase = async () => {
    const { error } = await supabase.auth.updateUser({
      data: { name: updatePseudo }, // ou { pseudo: newPseudo }
    });

    if (error) {
    } else {
      handleUpdate();
    }
  };

  const handleUpdate = async () => {
    // 1. Normaliser les valeurs de la base
    const basePseudo = name?.trim() || "";
    const baseSaveur = saveur?.trim() || "";
    const baseDescription = description?.trim() || "";
    const baseVille = normalizeString(villebase || "");

    // 2. Normaliser les valeurs saisies (états)
    const currentPseudo = updatePseudo.trim() || basePseudo;
    const currentSaveur = updateSaveur.trim() || baseSaveur;
    const currentDescription = updateDescription.trim() || baseDescription;
    const currentVille = normalizeString(updateVille);
    const baseTerritoire = isRegionCode(territoirebase)
      ? territoirebase
      : "";

    if (!currentVille || !updateTerritoire) {
      setUpdating(false);
      return toast.error("Renseignez la ville et le territoire du restaurant.");
    }

    // 3. Comparaison réelle
    const hasChangedPseudo = currentPseudo !== basePseudo;
    const hasChangedSaveur = currentSaveur !== baseSaveur;
    const hasChangedDescription = currentDescription !== baseDescription;
    const hasChangedVille = currentVille !== baseVille;
    const hasChangedTerritoire = updateTerritoire !== baseTerritoire;

    // 4. Si aucun champ n’a changé
    if (
      !hasChangedPseudo &&
      !hasChangedSaveur &&
      !hasChangedDescription &&
      !hasChangedVille &&
      !hasChangedTerritoire
    ) {
      setUpdating(false);
      return toast.info("Aucune modification n’a été apportée.");
    }

    setUpdating(true);
    // 5. Envoi complet même si vide
    const data = {
      pseudo: currentPseudo,
      saveur: currentSaveur,
      description: currentDescription,
      ville: currentVille,
      territoire: updateTerritoire,
    };
    try {
      const res = await axios({
        method: "post",
        url: `${import.meta.env.VITE_APP_API}restaurant/update-info/${id}`,
        data,
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res) {
        setCallA((prev) => !prev);
        if (res.data) {
          if (res.data.succes) {
            setUpdating(false);
            setRestaurant(res.data.doc);
            updateAccount(res.data.doc);
            return toast.success(res.data.succes);
          }
        }
      }
    } catch (error: any) {
      setCallA((prev) => !prev);
      setUpdating(false);
      console.log(error);
      if (error.response.data.message) {
        return toast.error(error.response.data.message);
      }
      return toast.error("Une erreur est survenue");
    }
  };

  return (
    <StyledFormGlobale>
      <div className="the-inputs">
        <input
          type="text"
          placeholder="Nom (pseudo,etablissement)"
          defaultValue={updatePseudo ? updatePseudo : name}
          onChange={(e) => setUpdatePseudo(e.target.value)}
        />
        <div className="box-saveur">
          <label htmlFor="restaurant-city">Ville de l’activité* :</label>
          <input
            id="restaurant-city"
            type="text"
            value={updateVille}
            onChange={(event) => setUpdateVille(event.target.value)}
            placeholder="Ex. Cayenne, Pointe-à-Pitre"
            required
          />
        </div>
        <div className="box-saveur">
          <label htmlFor="restaurant-territory">
            Territoire où se trouve votre activité* :
          </label>
          <select
            id="restaurant-territory"
            value={updateTerritoire}
            onChange={(event) => {
              const value = event.target.value;
              if (value === "" || isRegionCode(value)) {
                setUpdateTerritoire(value);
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
        <div className="box-saveur">
          <label htmlFor="saveur">Saveurs de* : </label>
          <select
            id="saveur"
            value={updateSaveur ? updateSaveur : capitalizeFirstLetter(saveur)}
            onChange={(e) => setUpdateSaveur(e.target.value)}
          >
            <option value="">--Selection de la saveur--</option>
            <option value="Guyane">Guyane</option>
            <option value="Guadeloupe">Guadeloupe</option>
            <option value="Martinique">Martinique</option>
            <option value="Mayotte">Mayotte</option>
          </select>
        </div>
        <textarea
          placeholder="Description, contact, horaire, ect (optionnel)"
          defaultValue={updateDescription ? updateDescription : description}
          onChange={(e) => setUpdateDescription(e.target.value)}
        ></textarea>
        {updating && (
          <div className="loading-wrapper">
            <Loading />
          </div>
        )}
        {!updating && (
          <button onClick={() => updatePseudoSupaBase()}>Enregistrer</button>
        )}
      </div>
    </StyledFormGlobale>
  );
};

export default FormGlobale;
const StyledFormGlobale = styled.div`
  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  .the-inputs {
    width: 100%;
    display: flex;
    margin: 0 auto;
    flex-direction: column;

    input,
    textarea,
    select {
      width: 100%;
      min-height: 42px;
      box-sizing: border-box;
      padding: 10px 11px;
      border: 1px solid ${COLORS.Bordure};
      border-radius: 10px;
      outline: none;
      margin-top: 8px;
      background: ${COLORS.white};
      color: ${COLORS.Texte};
      font: inherit;

      &:focus {
        border-color: ${COLORS.second};
        box-shadow: 0 0 0 3px rgba(39, 142, 165, 0.12);
      }
    }

    textarea {
      min-height: 110px;
      resize: vertical;
    }

    .loading-wrapper {
      max-width: 45px;
      min-height: 45px;
      display: flex;
      justify-content: center;
      align-items: center;
      margin: 10px auto;
    }

    .box-saveur {
      margin: 10px 0;
      display: flex;
      flex-direction: column;

      label {
        margin-top: 4px;
        color: ${COLORS.TexteSecondaire};
        font-size: 0.86rem;
        font-weight: 650;
      }
    }

    button {
      width: fit-content;
      min-width: 140px;
      min-height: 42px;
      padding: 0 16px;
      border: 0;
      border-radius: 10px;
      background: ${COLORS.main};
      color: ${COLORS.white};
      margin: 10px 0;
      font: inherit;
      font-weight: 700;
      cursor: pointer;

      &:hover {
        background: ${COLORS.second};
      }

      &:focus-visible {
        outline: 3px solid ${COLORS.yellow};
        outline-offset: 2px;
      }
    }
  }
`;
