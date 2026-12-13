import styled from "styled-components";
import { useState } from "react";
import MainHome from "./MainHome/MainHome";
import ListesHome from "../components/ListesHome/ListesHome";
import type { RegionCode } from "./LandingPageV2/territories";

const Home = () => {
  const [saveur, setSaveur] = useState<string>("");
  const [territoire, setTerritoire] = useState<RegionCode | "">("");

  return (
    <StyledHome>
      <MainHome
        setSaveur={setSaveur}
        saveur={saveur}
        territoire={territoire}
        setTerritoire={setTerritoire}
      />
      <ListesHome saveur={saveur} territoire={territoire} />
    </StyledHome>
  );
};

export default Home;
const StyledHome = styled.div``;
