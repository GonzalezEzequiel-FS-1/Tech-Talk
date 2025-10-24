import React from "react";
import { Typography, Container, Grid2 } from "@mui/material";
import { Article, People, Work, TrendingUp } from "@mui/icons-material";
import Hero from "../components/Layout/Hero";
import HomePageCards from "../components/Cards/HomePageCards";
import CommunityStats from "./ComunityStats";
const Home = () => {
  return (
    <Container maxWidth="lg" className="relative z-10">
     {/* Refactored multiple areas into its own component */}
      <Hero />
      <HomePageCards />
      <CommunityStats />
    </Container>
  );
};
export default Home;
