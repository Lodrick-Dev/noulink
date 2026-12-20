import type { ReactNode } from "react";
import { ClipboardList, Store } from "lucide-react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import COLORS from "../../Styles/Styles";
import { useOrder } from "../../Context/OrderContext";

type SellerWorkspaceProps = {
  title: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
  ordersOnly?: boolean;
};

const SellerWorkspace = ({
  title,
  description,
  actions,
  children,
  ordersOnly = false,
}: SellerWorkspaceProps) => {
  const { orders } = useOrder();
  const pendingOrders = orders.filter(
    (order) => order.status === "waiting",
  ).length;

  return (
    <StyledSellerWorkspace>
      <div className="workspace-inner">
        <div className="brand-row">
          <span className="brand-icon">
            <Store size={19} aria-hidden="true" />
          </span>
          <span className="brand-name">Nou Link</span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-label">Espace vendeur</span>
        </div>

        <header className="page-header">
          <div className="page-copy">
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          {actions && <div className="page-actions">{actions}</div>}
        </header>

        <nav className="workspace-nav" aria-label="Navigation vendeur">
          {!ordersOnly && (
            <NavLink
              to="/dashboard"
              end
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <Store size={18} aria-hidden="true" />
              <span>Mon établissement</span>
            </NavLink>
          )}
          <NavLink
            to="/seller/orders"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <ClipboardList size={18} aria-hidden="true" />
            <span>Commandes</span>
            {pendingOrders > 0 && (
              <span className="pending-count" aria-label={`${pendingOrders} en attente`}>
                {pendingOrders}
              </span>
            )}
          </NavLink>
        </nav>

        <div className="workspace-content">{children}</div>
      </div>
    </StyledSellerWorkspace>
  );
};

export default SellerWorkspace;

const StyledSellerWorkspace = styled.section`
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  min-height: calc(100vh - 64px);
  padding: 28px clamp(16px, 4vw, 48px) 64px;
  background:
    radial-gradient(circle at 95% 0%, rgba(39, 142, 165, 0.16), transparent 28rem),
    #e8eef5;

  .workspace-inner {
    width: 100%;
    max-width: 1280px;
    min-width: 0;
    box-sizing: border-box;
    margin: 0 auto;
  }

  .brand-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 26px;
    color: ${COLORS.main};
  }

  .brand-icon {
    display: grid;
    width: 36px;
    height: 36px;
    place-items: center;
    border-radius: 11px;
    background: ${COLORS.main};
    color: ${COLORS.white};
  }

  .brand-name {
    font-size: 1.05rem;
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  .brand-divider {
    width: 1px;
    height: 20px;
    margin: 0 2px;
    background: ${COLORS.Bordure};
  }

  .brand-label {
    color: ${COLORS.TexteSecondaire};
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .page-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 22px;
    padding: 22px 24px;
    border: 1px solid #bdcbd9;
    border-left: 6px solid ${COLORS.second};
    border-radius: 17px;
    background: ${COLORS.Carte};
    box-shadow: 0 9px 22px rgba(31, 64, 104, 0.09);
  }

  .page-copy h1 {
    margin: 0;
    color: ${COLORS.Texte};
    font-size: clamp(1.8rem, 3vw, 2.45rem);
    letter-spacing: -0.045em;
    line-height: 1.15;
  }

  .page-copy p {
    margin: 9px 0 0;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.98rem;
    line-height: 1.55;
  }

  .page-actions {
    flex: 0 0 auto;
  }

  .workspace-nav {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 100%;
    padding: 5px;
    border: 2px solid #bdcbd9;
    border-radius: 14px;
    background: ${COLORS.Carte};
    box-shadow: 0 7px 18px rgba(31, 64, 104, 0.09);
  }

  .workspace-nav a {
    display: inline-flex;
    min-height: 42px;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 0 15px;
    border-radius: 10px;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.9rem;
    font-weight: 700;
    text-decoration: none;
    transition:
      background-color 150ms ease,
      color 150ms ease;
  }

  .workspace-nav a:hover {
    background: ${COLORS.Fond};
    color: ${COLORS.main};
  }

  .workspace-nav a.active {
    background: ${COLORS.main};
    color: ${COLORS.white};
  }

  .pending-count {
    display: inline-grid;
    min-width: 21px;
    height: 21px;
    place-items: center;
    padding: 0 5px;
    border-radius: 999px;
    background: ${COLORS.yellow};
    color: ${COLORS.main};
    font-size: 0.72rem;
    font-weight: 800;
  }

  .workspace-content {
    width: 100%;
    min-width: 0;
    margin-top: 24px;
  }

  @media screen and (max-width: 650px) {
    padding: 20px 8px 42px;

    .brand-row {
      margin-bottom: 22px;
    }

    .page-header {
      align-items: stretch;
      flex-direction: column;
      gap: 16px;
      padding: 18px;
    }

    .page-actions {
      width: 100%;
    }

    .workspace-nav {
      display: flex;
      width: 100%;
      box-sizing: border-box;
    }

    .workspace-nav a {
      min-width: 0;
      flex: 1;
      padding: 0 8px;
      font-size: 0.82rem;
    }
  }
`;
