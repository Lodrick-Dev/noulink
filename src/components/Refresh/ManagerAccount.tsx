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
  const { setIsPremium, setToken, setUserAuth, token } = Dynamic();
  const nav = useNavigate();
  const deleteAccount = async () => {
    if (!window.confirm("Supprimer votre compte ?")) return;
    if (!token) {
      toast.error("Votre session a expiré. Veuillez vous reconnecter.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.delete(
        `${import.meta.env.VITE_APP_API}restaurant/delete-account-supab`,
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!res.data?.success) {
        throw new Error(
          res.data?.message || "La suppression du compte n’a pas abouti.",
        );
      }

      const { error: signOutError } = await supabase.auth.signOut({
        scope: "local",
      });
      if (signOutError) {
        console.error(
          "Impossible de révoquer la session locale après suppression :",
          signOutError,
        );
        for (const key of [
          supabaseAuthStorageKey,
          `${supabaseAuthStorageKey}-code-verifier`,
          `${supabaseAuthStorageKey}-user`,
        ]) {
          localStorage.removeItem(key);
        }
      }

      setUserAuth(null);
      setToken("");
      setIsPremium(false);
      nav("/", { replace: true });
      toast.success(res.data.message || "Compte supprimé avec succès.");
    } catch (error: unknown) {
      console.error("Erreur lors de la suppression du compte :", error);
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message || "Une erreur est survenue"
        : error instanceof Error
          ? error.message
          : "Une erreur est survenue";
      toast.error(message);
    } finally {
      setLoading(false);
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
