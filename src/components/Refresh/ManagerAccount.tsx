import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import styled from "styled-components";
import COLORS from "../../Styles/Styles";
import { supabase } from "../utils/supabaseClient";
import Loading from "../utils/Loading";

const ManagerAccount = () => {
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const deleteAccount = async () => {
    if (window.confirm("Supprimer votre compte ? ")) {
      setLoading(true);
      try {
        const res = await axios({
          method: "delete",
          url: `${import.meta.env.VITE_APP_API}restaurant/delete/${"mon d=id"}`,
          withCredentials: true,
        });
        console.log(res);
        if (res.data) {
          setLoading(false);
          if (res.data.succes) {
            nav("/");
          }
          return toast.success(res.data.succes);
        }
      } catch (error) {
        setLoading(false);
        console.log(error);
        return toast.error("Une erreur est survenue");
      }
    }
  };

  // const handleLogout = async () => {
  //   try {
  //     console.log("🔵 Début de la déconnexion...");

  //     const { error } = await supabase.auth.signOut();

  //     console.log("🔵 Résultat signOut :", { error });

  //     if (error) {
  //       console.error("❌ Erreur déconnexion complète :", error);
  //       console.error("❌ Message :", error.message);
  //       console.error("❌ Code :", error.code);
  //       console.error("❌ Status :", error.status);

  //       alert(`Erreur déconnexion : ${error.message}`);
  //       return;
  //     }

  //     console.log("✅ Déconnexion Supabase réussie");

  //     alert("Vous avez été déconnecté");

  //     window.location.href = "/";
  //   } catch (error) {
  //     console.error("🔥 Exception pendant la déconnexion :", error);

  //     if (error instanceof Error) {
  //       console.error("🔥 Message :", error.message);
  //       console.error("🔥 Stack :", error.stack);
  //       alert(`Erreur inattendue : ${error.message}`);
  //     } else {
  //       console.error("🔥 Erreur inconnue :", error);
  //       alert("Erreur inattendue lors de la déconnexion");
  //     }
  //   }
  // };

  const handleLogout = async () => {
    try {
      console.log("🔵 Début de la déconnexion...");

      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      console.log("🟢 Session avant signOut :", sessionData);
      console.log("🟢 Erreur session :", sessionError);

      const { error } = await supabase.auth.signOut();

      console.log("🔵 Résultat signOut :", { error });

      if (error) {
        console.error("❌ Erreur déconnexion :", error);
        console.error("❌ Message :", error.message);
        console.error("❌ Status :", error.status);
        return;
      }

      console.log("✅ Déconnexion Supabase réussie");

      window.location.href = "/";
    } catch (error) {
      console.error("🔥 Exception pendant la déconnexion :", error);
    }
  };
  return (
    <StyledManagerAccount>
      <button
        type="button"
        className="delete-btn-compte"
        onClick={deleteAccount}
        disabled={loading}
      >
        {loading ? <Loading /> : "Supprimer mon compte"}
      </button>
      <button type="button" className="logout" onClick={handleLogout}>
        Déconnexion
      </button>
    </StyledManagerAccount>
  );
};
export default ManagerAccount;
const StyledManagerAccount = styled.div`
  margin: 0;
  padding: 14px 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  border-top: 1px solid ${COLORS.Bordure};

  button {
    display: inline-flex;
    min-height: 40px;
    align-items: center;
    justify-content: center;
    padding: 9px 14px;
    border: 0;
    border-radius: 9px;
    color: ${COLORS.white};
    font: inherit;
    font-size: 0.85rem;
    font-weight: 700;
    cursor: pointer;
    transition:
      transform 150ms ease,
      opacity 150ms ease;

    &:hover:not(:disabled) {
      transform: translateY(-1px);
    }

    &:focus-visible {
      outline: 3px solid ${COLORS.yellow};
      outline-offset: 2px;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  .delete-btn-compte {
    background: ${COLORS.Inactif};
  }

  .logout {
    background: ${COLORS.main};
  }

  @media screen and (max-width: 480px) {
    button {
      width: 100%;
    }
  }
`;
