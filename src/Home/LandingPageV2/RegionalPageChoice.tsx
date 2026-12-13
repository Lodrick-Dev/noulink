import styled from "styled-components";
import { ArrowRight, MapPin } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import COLORS from "../../Styles/Styles";
import { TERRITORIES } from "./territories";

const RegionalPageChoice = () => {
  const location = useLocation();

  if (!location.state?.showRegionalPageChoice) return null;

  return (
    <Banner>
      <div className="intro">
        <MapPin size={18} aria-hidden="true" />
        <div>
          <strong>Tu veux revoir ta page territoriale ?</strong>
          <p>Tu peux y retourner quand tu le souhaites.</p>
        </div>
      </div>
      <div className="territories" aria-label="Choisir un territoire">
        {TERRITORIES.map(({ flag, name, path }) => (
          <Link className="territory available" key={path} to={path}>
            <span aria-hidden="true">{flag}</span>
            {name}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </Banner>
  );
};

export default RegionalPageChoice;

const Banner = styled.aside`
  display: flex;
  min-height: 76px;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 18px 28px;
  padding: 13px 20px;
  background: #eaf5f3;
  color: ${COLORS.main};

  .intro {
    display: flex;
    align-items: center;
    gap: 9px;
  }

  .intro > svg {
    flex: 0 0 auto;
    color: ${COLORS.second};
  }

  .intro strong {
    display: block;
    font-size: 0.79rem;
  }

  .intro p {
    margin: 0;
    color: ${COLORS.TexteSecondaire};
    font-size: 0.72rem;
    line-height: 1.5;
  }

  .territories {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }

  .territory {
    display: inline-flex;
    min-height: 36px;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 0 11px;
    border: 1px solid rgba(31, 64, 104, 0.14);
    border-radius: 999px;
    background: rgba(253, 253, 253, 0.72);
    color: ${COLORS.main};
    font-size: 0.78rem;
    font-weight: 800;
  }

  .available {
    border-color: ${COLORS.second};
    background: ${COLORS.white};
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .available:hover {
    color: ${COLORS.second};
  }

  .territory > span {
    font-size: 1rem;
  }

  @media (max-width: 650px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
    padding: 12px 20px;

    .intro {
      align-items: flex-start;
    }

    .intro > svg {
      margin-top: 1px;
    }

    .territories {
      padding-left: 27px;
    }

    .territory {
      padding: 0 9px;
      font-size: 0.72rem;
    }
  }
`;
