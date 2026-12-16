import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import styled from "styled-components";
import COLORS from "../../Styles/Styles";
import {
  supabase,
  supabaseAuthStorageKey,
} from "../utils/supabaseClient";
import Loading from "../utils/Loading";
import { Dynamic } from "../../Context/ContextDynamique";

const ManagerAccount = () => {
  const [loading, setLoading] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const { setIsPremium, setToken, setUserAuth } = Dynamic();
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

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        console.error("Erreur lors de la déconnexion :", error);
        try {
          for (const key of [
            supabaseAuthStorageKey,
            `${supabaseAuthStorageKey}-code-verifier`,
            `${supabaseAuthStorageKey}-user`,
          ]) {
            localStorage.removeItem(key);
          }
          const { error: localSignOutError } =
            await supabase.auth.signOut({ scope: "local" });
          if (localSignOutError) throw localSignOutError;
          setUserAuth(null);
          setToken("");
          setIsPremium(false);
          toast.warning(
            "Déconnexion effectuée sur cet appareil, mais le serveur n’a pas confirmé la révocation.",
          );
          nav("/", { replace: true });
        } catch (storageError) {
          console.error(
            "Impossible d’effacer la session locale :",
            storageError,
          );
          toast.error(
            "Impossible de terminer la déconnexion. Veuillez réessayer.",
          );
        }
        return;
      }

      nav("/", { replace: true });
    } catch (error) {
      console.error("Erreur inattendue lors de la déconnexion :", error);
      toast.error("Une erreur est survenue lors de la déconnexion.");
    } finally {
      setLoggingOut(false);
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
      <button
        type="button"
        className="logout"
        onClick={handleLogout}
        disabled={loggingOut}
        aria-busy={loggingOut}
      >
        {loggingOut ? (
          <>
            <Loading />
            <span>Déconnexion en cours…</span>
          </>
        ) : (
          "Déconnexion"
        )}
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
    gap: 8px;
    background: ${COLORS.main};
  }

  @media screen and (max-width: 480px) {
    button {
      width: 100%;
    }
  }
`;
