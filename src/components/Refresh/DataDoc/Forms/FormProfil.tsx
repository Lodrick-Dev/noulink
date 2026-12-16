import { useEffect, useRef, useState } from "react";
import Loading from "../../../utils/Loading";
import { isFileSizeValid, isValidImageFile } from "../../../utils/fonctions";
import axios from "axios";
import { toast } from "react-toastify";
import styled from "styled-components";
import COLORS from "../../../../Styles/Styles";
import { Dynamic } from "../../../../Context/ContextDynamique";
import { X } from "lucide-react";

const FormProfil = ({
  imgProfilUploaded,
  email,
  setCallA,
}: {
  imgProfilUploaded: string | undefined;
  email: string | undefined;
  setCallA: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { token, userAuth } = Dynamic();
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [imageProfil, setImageProfil] = useState<string | undefined>();
  const handleChangeProfil = () => {
    inputRef.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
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
      setUploading(true);
      await handleUpdateProfil(file);
      setUploading(false);
      // setImageProfil(imageURL);
    }
    // Mise à jour de l'aperçu
    // Ici tu peux aussi envoyer le fichier à ton backend si besoin
  };

  const handleUpdateProfil = async (img: File) => {
    const data = new FormData();
    // data.append("url", restaurant?.profil ? restaurant?.profil : "");
    data.append("profil", img);
    data.append("email", email ? email : "");
    try {
      const res = await axios({
        method: "post",
        url: `${import.meta.env.VITE_APP_API}restaurant/update-profil/${
          userAuth?.id
        }`,
        withCredentials: true,
        data,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      if (res) {
        setCallA((prev) => !prev);
        if (res.data) {
          setImageProfil(res.data.url);
          return toast.success(res.data.succes);
        }
      }
    } catch (error: any) {
      console.log(error);
      setCallA((prev) => !prev);
      if (error.response?.data?.message) {
        return toast.error(error.response?.data?.message);
      }
      return toast.error(
        "Une erreur est survenue lors de la mise jour du profil"
      );
    }
  };

  const deleteImageProfil = async () => {
    if (imageProfil) {
      setUploading(true);
      try {
        const res = await axios({
          method: "post",
          url: `${import.meta.env.VITE_APP_API}restaurant/delete-profil/${
            userAuth?.id
          }`,
          withCredentials: true,
          data: {
            url: imageProfil,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (res) {
          setUploading(false);
          setCallA((prev) => !prev);
          if (res.data) {
            setImageProfil("");
            return toast.success(res.data.succes);
          }
        }
      } catch (error: any) {
        console.log(error);
        setUploading(false);
        setCallA((prev) => !prev);
        if (error.response?.data?.message) {
          return toast.error(error.response?.data?.message);
        }
        return toast.error(
          "Une erreur est survenue lors de la mise jour du profil"
        );
      }
    }
  };
  useEffect(() => {
    if (imgProfilUploaded) {
      setImageProfil(imgProfilUploaded);
    }
  }, [imgProfilUploaded]);
  return (
    <StyledFormProfil className="profil-img">
      {uploading && <Loading />}
      {imageProfil && <X className="red" onClick={() => deleteImageProfil()} />}
      {!uploading && (
        <img
          // src={restaurant.profil}
          src={imageProfil ? imageProfil : "/assets/logo.png"}
          alt="image-profil"
          onClick={() => handleChangeProfil()}
        />
      )}
      {!uploading && (
        <input
          type="file"
          className="input-file"
          ref={inputRef}
          accept=".jpeg,.jpg,.png"
          onChange={handleFileChange}
        />
      )}
      <span onClick={() => handleChangeProfil()}>Modifier la photo</span>
    </StyledFormProfil>
  );
};

export default FormProfil;
const StyledFormProfil = styled.div`
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  .red {
    color: ${COLORS.red};
    cursor: pointer;
  }

  img {
    width: 112px;
    height: 112px;
    box-sizing: border-box;
    object-fit: cover;
    border: 1px solid ${COLORS.Bordure};
    border-radius: 20px;
    padding: 4px;
    margin: 5px;
    cursor: pointer;
    background: ${COLORS.Fond};
  }

  .input-file {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    clip-path: inset(50%);
  }

  span {
    cursor: pointer;
    padding: 6px 0;
    color: ${COLORS.main};
    font-size: 0.82rem;
    font-weight: 700;
  }
`;
