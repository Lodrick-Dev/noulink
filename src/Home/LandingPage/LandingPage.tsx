import styled from "styled-components";
import COLORS from "../../Styles/Styles";
import { Slide } from "react-awesome-reveal";
import Faq from "../../components/FAQ/faq";
import AbonnementCard from "../../components/AbonnementCard/AbonnementCard";
import FreeYearAbonnementCard from "../../components/AbonnementCard/FreeYearAbonnementCard";
import Intro from "./Intro";
import HowItWorks from "./HowItWorks";
import Story from "./Story";
import Feedback from "./Feedback";
import DownloadApp from "../../components/DownloadApp/DownloadApp";
import ActivitySection from "./ActivitySection";

const LandingPage = () => {
  return (
    <StyledLandingPage>
      <Slide direction="up" triggerOnce>
        <ActivitySection />
      </Slide>
      <section className="hero">
        <Intro />
      </section>
      <DownloadApp />
      <Slide direction="up" triggerOnce>
        <div className="feed-landing">
          <Feedback />
        </div>
      </Slide>
      <div className="story-landing">
        <Slide direction="up" triggerOnce>
          <Story />
        </Slide>
      </div>
      <Slide direction="up" triggerOnce>
        <HowItWorks />
      </Slide>
      {/* <Slide direction="up" triggerOnce>
        <ActivitySection />
      </Slide> */}
      <div className="car-ab">
        <Slide direction="up" triggerOnce>
          <div className="plan-options">
            <FreeYearAbonnementCard />
            <AbonnementCard />
          </div>
        </Slide>
      </div>
      <DownloadApp />
      <div className="faq">
        <Slide direction="up" triggerOnce>
          <Faq />
        </Slide>
      </div>
    </StyledLandingPage>
  );
};

export default LandingPage;

const StyledLandingPage = styled.section`
  color: ${COLORS.white};
  position: relative;
  background: ${COLORS.main};
  .hero {
    text-align: center;
    max-width: 100%;
    margin: 0 auto;
    height: 100svh;
    background: url("/assets/imgland.png");
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
  }
  .feed-landing {
    width: 100%;
    height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    /* background: url("/assets/imgbg11.png") center/cover no-repeat; */
  }
  .story-landing {
    height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: url("/assets/imglanding.jpg") center/cover no-repeat;
  }
  /* .section-2 {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 40px 10px;
    width: 80%;
    margin: 50px auto;
    h3 {
      font-size: 2rem;
    }
    > p {
      margin-top: 20px;
      text-align: center;
      > strong {
        color: ${COLORS.main};
      }
    }
  } */
  .car-ab {
    background: ${COLORS.second};
    padding: 50px 20px;

    .plan-options {
      display: grid;
      max-width: 850px;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: stretch;
      gap: 20px;
      margin: 0 auto;
    }
  }
  .faq {
    height: auto;
    padding: 50px 20px;
  }
  @media (max-width: 450px) {
    .car-ab .plan-options {
      grid-template-columns: 1fr;
    }

    .hero {
      height: 90svh;
      background: url("/assets/imgland.png");
      /* background: url("/assets/imgbg11.png"); */
      background-position: center;
      background-repeat: no-repeat;
      background-size: cover;
    }
    .story-landing {
      height: auto;
    }
  }
`;
