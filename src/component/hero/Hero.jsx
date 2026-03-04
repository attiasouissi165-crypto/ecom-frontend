import { Box, Button, Container, Stack, Typography } from "@mui/material";

import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import "./slider.css";

// import required modules
import { Pagination, Autoplay } from "swiper/modules";
import { useTheme } from "@emotion/react";
import IconSection from "./iconSection";
const myslider = [
  { text: "MEN", link: "src/imgs/banner-15.jpg" },
  { text: "WOMAN", link: "src/imgs/banner-25.jpg" },
];

function Hero() {
  const theme = useTheme();
  return (
    <Container >


      <Box sx={{pt:3, mt: 3, display: "flex", alignItems: "center", gap: 1.5 }}>
   <Swiper
        loop={true}
        autoplay={{ transform: 2500 }}
        pagination={{
          dynamicBullets: true,
        }}
        modules={[Pagination, Autoplay]}
        className="mySwiper"
      >
        {myslider.map((item) => {
          return (
            <SwiperSlide key={item.link} className="parent-slider">
              {" "}
              <img
              
                src={item.link}
                alt=""
              
              />
              <Box
                sx={{
                  [theme.breakpoints.up("sm")]: {
                    position: "absolute",
                    left: "10%",
                    textAlign: "left",
                  },
                  [theme.breakpoints.down("sm")]: {
                    pt: 4,
                    pb: 6,
                  },
                }}
              >
                {" "}
                <Typography
          
                  sx={{ color: "#222" }}
                  variant="h6"
                >
                  LIFESTYLE COLLECTION
                </Typography>
                <Typography
                
                  sx={{ color: "#222", fontWeight: 400, my: 1 }}
                  variant="h4"
                >
                  {item.text}
                </Typography>
                <Stack
                  sx={{ justifyContent: { xs: "center", sm: "left" } }}
                  direction={"row"}
                  alignItems={"center"}
                >
                  <Typography
             
                    sx={{ color: "#333", mr: 1 }}
                    variant="h5"
                  >
                    SALE UP TO
                  </Typography>
                  <Typography
         
                    sx={{ color: "#D23F57" }}
                    variant="h5"
                  >
                    30% OFF
                  </Typography>
                </Stack>
                <Typography
             
                  sx={{ color: "#000", fontWeight: 300, my: 1 }}
                  variant="body1"
                >
                  Get free shipping on orders over $99.00
                </Typography>
                <Button
                  sx={{
                    px: 5,
                    py: 1,
                    mt: 2,
                    background: "#222",
                    boxShadow: "0 4px 16px rgba(43,52, 59, 0.1)",
                    color: "#fff",
                    borderRadius: "5px",
                    ":hover": {
                      bgcolor: "#151515",
                      boxShadow: "0 4px 16px rgba(43,52, 59, 0.1)",
                    },
                  }}
                >
                  shop now
                </Button>
              </Box>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <Box sx={{ display: { xs: "none", md: "block", minWidth: "26.5%" } }}>
        <Box sx={{ position: "relative" }}>
          <img width={"100%"} src="/src/imgs/banner-17.jpg" alt="" />
          <Stack
            sx={{
              position: "absolute",
              top: "50%",
              transform: "translatey(-50%)",
              left: 31,
            }}
          >
            <Typography
              variant="caption"
              sx={{ color: "#2B3445", fontSize: "18px" }}
            >
              NEW ARRIVALS
            </Typography>
            <Typography
              variant="h6"
              sx={{ color: "#2B3445", fontSize: "16px", mt: 1 }}
            >
              SUMMER
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#2B3445", fontSize: "18px" }}
            >
              SALE 28% OFF
            </Typography>
            <Link
              sx={{
                color: "#2B3445",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                transition: "0.2s",
                "&:hover": {
                  color: "#D23F57",
                  cursor: "pointer",
                },
              }}
              href="#"
              underline="none"
            >
              shop new
              <ArrowForwardIcon />
            </Link>
          </Stack>
        </Box>
        <Box sx={{ position: "relative" }}>
          <img width={"100%"} src="/src/imgs/banner-16.jpg" alt="" />
          <Stack
            sx={{
              position: "absolute",
              top: "50%",
              transform: "translatey(-50%)",
              left: 31,
            }}
          >
            <Typography
              variant="caption"
              sx={{ color: "#2B3445", fontSize: "18px" }}
            >
              GAMING 4K
            </Typography>
            <Typography
              variant="h6"
              sx={{ color: "#2B3445", fontSize: "16px", mt: 1 }}
            >
              DESKYOPS &
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#2B3445", fontSize: "18px" }}
            >
              LAPTOPS
            </Typography>
            <Link
              sx={{
                color: "#2B3445",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                transition: " 0.2s",
                "&:hover": {
                  color: "#D23F57",
                  cursor: "pointer",
                },
              }}
              href="#"
              underline="none"
            >
              shop new
              <ArrowForwardIcon />
            </Link>
          </Stack>
        </Box>
      </Box>


      </Box>


   



       <IconSection/>
    </Container>
  );
}

export default Hero;
