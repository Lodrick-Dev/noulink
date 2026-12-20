import styled from "styled-components";
import { useState } from "react";
import MainHome from "./MainHome/MainHome";
import ListesHome from "../components/ListesHome/ListesHome";

const Home = () => {
  const [saveur, setSaveur] = useState<string>("");
  const [radiusKm, setRadiusKm] = useState(20);

  return (
    <StyledHome>
      <MainHome
        setSaveur={setSaveur}
        saveur={saveur}
        radiusKm={radiusKm}
        setRadiusKm={setRadiusKm}
      />
      <ListesHome
        saveur={saveur}
        radiusKm={radiusKm}
        setRadiusKm={setRadiusKm}
      />
    </StyledHome>
  );
};

export default Home;
const StyledHome = styled.div``;
