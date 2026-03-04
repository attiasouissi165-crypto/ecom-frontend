import React from "react";
import { Box, CssBaseline } from "@mui/material";
import Header1 from "../header/Header1";
import Header2 from "../header/Header2";
import Header3 from "../header/Header3";
import Hero from "../hero/Hero";
import Footer from "../footer/footer";
import ScrallToTop from "../scrall/ScrallToTop";
import ProductsList from "./producLlist";
const HomePage = () => {
  return (
    <>
      <CssBaseline />
      <Header1 />
      <Header2 />
      <Header3 />
      <Box sx={{ bgcolor: (theme) => theme.palette.bg.main }}>
        <Hero />

      </Box>
       <ProductsList />
      <Footer />
      <ScrallToTop />
    </>
  );
};

export default HomePage;
