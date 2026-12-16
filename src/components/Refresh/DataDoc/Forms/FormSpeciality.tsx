import styled from "styled-components";
import { SquarePlus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import COLORS from "../../../../Styles/Styles";
import { capitalizeFirstLetter } from "../../../utils/fonctions";
import { Dynamic } from "../../../../Context/ContextDynamique";
type TypeProps = {
  speciality: string[];
  id: string;
  setCallA: React.Dispatch<React.SetStateAction<boolean>>;
};
const FormSpeciality = ({ speciality, id, setCallA }: TypeProps) => {
  const { token } = Dynamic();
  const [updating, setUpdating] = useState(false);
  const [newSpeciality, setNewSpeciality] = useState<string>("");
  const [specialityLocal, setSpecialityLocal] = useState<string[]>([]);

  //delete
  const deleteEl = async (valueToDelete: string) => {
    const updated = specialityLocal.filter((m) => m !== valueToDelete);
    setSpecialityLocal(updated);
    await handleUpdate(updated);
  };

  const addEl = async () => {
    const trimmed = newSpeciality.trim().toLowerCase();
    if (!trimmed) {
      return toast.warning("Spécialité vide !");
    }

    if (specialityLocal.includes(trimmed)) {
      return toast.info("Cette spécialité est déjà ajoutée.");
    }

    if (specialityLocal.length >= 7) {
      return toast.info("Maximum 7 spécialités.");
    }
    setUpdating(true);
    const updated = [...specialityLocal, trimmed];
    setSpecialityLocal(updated);
    setNewSpeciality(""); // vider le champ
    await handleUpdate(updated);
    setUpdating(false);
  };

  //speciality api
  const handleUpdate = async (array: string[]) => {
    try {
      const res = await axios({
        method: "post",
        url: `${
          import.meta.env.VITE_APP_API
        }restaurant/update-speciality/${id}`,
        data: { speciality: array },
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res) {
        setCallA((prev) => !prev);
        if (res.data.succes) {
          setSpecialityLocal(res.data.speciality);
          setNewSpeciality("");
          return;
          //toast.error(res.data.succes);
        }
      }
    } catch (error: any) {
      setCallA((prev) => !prev);
      setUpdating(false);
      console.log(error);
      setSpecialityLocal([]);
      if (error.response.data.message) {
        return toast.error(error.response.data.message);
      }
      return toast.error("Une erreur est survenue");
    }
  };
  useEffect(() => {
    if (speciality && speciality.length > 0) {
      setSpecialityLocal(speciality);
    }
  }, [speciality]);
  return (
    <StyledFormSpeciality>
      <div className="specility-box">
        <span>7 spécialités max</span>
        {Array.isArray(specialityLocal) &&
          specialityLocal.map((el, i) => (
            <div className="box-specia" key={i}>
              <p>{capitalizeFirstLetter(el)}</p>
              <Trash2
                className="delete"
                size={20}
                onClick={() => deleteEl(el)}
              />
            </div>
          ))}
      </div>
      {specialityLocal && specialityLocal.length < 7 && (
        <div className="add-speciality">
          <input
            type="text"
            value={newSpeciality ? newSpeciality : ""}
            placeholder="Ajouter une spécialité"
            onChange={(e) => setNewSpeciality(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addEl()}
          />
          {!updating && (
            <SquarePlus
              className="icon-add-plat"
              size={25}
              onClick={() => addEl()}
            />
          )}
        </div>
      )}
    </StyledFormSpeciality>
  );
};

export default FormSpeciality;
const StyledFormSpeciality = styled.div`
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  padding: 14px;
  border: 1px solid ${COLORS.Bordure};
  border-radius: 12px;
  background: ${COLORS.Carte};
  display: flex;
  flex-direction: column;

  .specility-box {
    padding: 0;

    .box-specia {
      align-items: center;
      margin-top: 8px;
      padding: 9px 10px;
      display: flex;
      justify-content: space-between;
      gap: 12px;
      border-radius: 9px;
      background: ${COLORS.Fond};

      p {
        margin: 0;
        color: ${COLORS.Texte};
        font-size: 0.9rem;
      }

      .delete {
        flex: 0 0 auto;
        color: ${COLORS.Inactif};
        cursor: pointer;
      }
    }

    span {
      display: block;
      color: ${COLORS.TexteSecondaire};
      font-size: 0.78rem;
      font-weight: 600;
    }
  }

  .add-speciality {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 12px;

    input {
      min-width: 0;
      flex: 1;
      outline: none;
      border: 1px solid ${COLORS.Bordure};
      padding: 10px 11px;
      border-radius: 9px;
      color: ${COLORS.Texte};
      font: inherit;
    }

    .icon-add-plat {
      flex: 0 0 auto;
      padding: 6px;
      border-radius: 9px;
      background: ${COLORS.main};
      color: ${COLORS.white};
      cursor: pointer;
    }
  }
`;
