import styled from "styled-components";
import { CircleX, SquarePlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import COLORS from "../../../../Styles/Styles";
import { isFileSizeValid, isValidImageFile } from "../../../utils/fonctions";
import { Dynamic } from "../../../../Context/ContextDynamique";
import LoadingBlue from "../../../Loading/LoadingBlue";
import SkeletonLoader from "../../../utils/SkeletonLoader";
type TypeProps = {
  galerie: string[];
  id: string;
  setCallA: React.Dispatch<React.SetStateAction<boolean>>;
};
const FormGalerie = ({ galerie, id, setCallA }: TypeProps) => {
  const { token } = Dynamic();
  const [updating, setUpdating] = useState(false);
  const [galerieLocal, setGalerieLocal] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const handleChargeImg = () => {
    if (galerieLocal.length < 3) {
      inputRef.current?.click();
    } else {
      return toast.error("Max 3 images");
    }
  };

  const handleCheckImg = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      //check mimi et extension
      if (!isValidImageFile(file)) {
        return toast.error(
          "Image invalide. Seuls les formats JPG, JPEG et PNG sont autorisés."
        );
      }

      //checkk taille
      if (!isFileSizeValid(file)) {
        return toast.error("L’image est trop lourde. Taille maximale : 5 Mo.");
      }
      setUpdating(true);
      await handleUpdateGalerie(file);
      setUpdating(false);
    }
  };

  const handleUpdateGalerie = async (img: File) => {
    const data = new FormData();
    data.append("galerie", img);
    try {
      const res = await axios({
        method: "post",
        url: `${
          import.meta.env.VITE_APP_API
        }restaurant/update-galerie/add/${id}`,
        withCredentials: true,
        data,
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });
      if (res) {
        setCallA((prev) => !prev);
        if (res.data) {
          setGalerieLocal(res.data.galerie);
          return toast.success(res.data.succes);
        }
      }
    } catch (error: any) {
      setCallA((prev) => !prev);
      console.log(error);
      if (error.response.data.message) {
        return toast.error(error.response.data.message);
      }
      return toast.error(
        "Une erreur est survenue lors de la mise jour de la galerie"
      );
    }
  };

  //delete
  const deleteImg = async (url: string) => {
    setUpdating(true);
    try {
      const res = await axios({
        method: "post",
        url: `${
          import.meta.env.VITE_APP_API
        }restaurant/update-galerie/delete/${id}`,
        data: { url },
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res) {
        setCallA((prev) => !prev);
        if (res.data.succes) {
          setGalerieLocal(res.data.galerie);
          setUpdating(false);
          return toast.success(res.data.succes);
          //toast.error(res.data.succes);
        }
      }
    } catch (error) {
      setCallA((prev) => !prev);
      setUpdating(false);
      console.log(error);
      return toast.error("Une erreur est survenue");
    }
  };

  useEffect(() => {
    if (galerie && galerie.length > 0) {
      setGalerieLocal(galerie);
    }
  }, [galerie]);
  return (
    <StyledFormGalerie>
      <div className="galerie-box">
        <span>Galerie (max 3 images) </span>
        {Array.isArray(galerieLocal) &&
          galerieLocal.map((el, i) => (
            <div className="imgs-galeries" key={i}>
              {updating && (
                <div className="to-loading">
                  <SkeletonLoader />
                </div>
              )}
              {!updating && (
                <CircleX
                  className="icon-delete"
                  size={25}
                  onClick={() => !updating && deleteImg(el)}
                />
              )}
              {!updating && <img src={el} alt={`img-galerie-${i}`} />}
            </div>
          ))}
        {galerieLocal && galerieLocal.length < 3 && (
          <div className="box-i-add">
            <input
              type="file"
              className="input-file"
              ref={inputRef}
              accept=".jpeg,.jpg,.png"
              onChange={handleCheckImg}
            />
            {!updating ? (
              <SquarePlus
                className="icon-add-img"
                size={40}
                onClick={handleChargeImg}
              />
            ) : (
              <LoadingBlue />
            )}
          </div>
        )}
      </div>
    </StyledFormGalerie>
  );
};

export default FormGalerie;
const StyledFormGalerie = styled.div`
  width: 100%;
  min-width: 0;

  .galerie-box {
    display: grid;
    width: 100%;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 12px;
    padding: 0;

    span {
      display: block;
      width: 100%;
      grid-column: 1 / -1;
      color: ${COLORS.TexteSecondaire};
      font-size: 0.8rem;
      text-align: left;
    }

    .imgs-galeries {
      width: 100%;
      aspect-ratio: 1;
      position: relative;
      overflow: hidden;
      border-radius: 12px;

      .to-loading {
        position: absolute;
        inset: 0;
        background: #191919ba;
        backdrop-filter: blur(5px);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 50;
      }

      .icon-delete {
        position: absolute;
        top: 7px;
        right: 7px;
        padding: 4px;
        background: ${COLORS.white};
        border-radius: 50%;
        z-index: 20;
        cursor: pointer;
        color: ${COLORS.red};
      }

      img {
        display: block;
        width: 100%;
        height: 100%;
        border-radius: 12px;
        object-fit: cover;
      }
    }

    .box-i-add {
      min-height: 100px;
      display: flex;
      justify-content: center;
      align-items: center;
      border: 1px dashed ${COLORS.Bordure};
      border-radius: 12px;
      background: ${COLORS.Fond};

      input {
        display: none;
      }

      .icon-add-img {
        color: ${COLORS.main};
        cursor: pointer;
      }
    }
  }
`;
