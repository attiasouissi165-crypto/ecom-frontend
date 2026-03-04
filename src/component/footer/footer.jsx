import { Box, Typography } from "@mui/material";
import React from "react";

function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "",
        py: 1.3,
        borderTopLeftRadius: "8",
        borderTopRightRadius: "8",
      }}
    >
      <Typography
        justifyContent={"center"}
        display={"flex"}
        alignItems={"center"}
        color={"HighlightText"}
        sx={{
          fontSize: "18",
        }}
        variant="h6"
      >
        Designed and developed by 02023
      </Typography>
    </Box>
  );
}

export default Footer;
