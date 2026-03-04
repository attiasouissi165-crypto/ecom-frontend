import React from "react";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { Fab, useScrollTrigger, Zoom } from "@mui/material";
function ScrallToTop() {
  return (
    <Zoom in={useScrollTrigger({threshold :200})}>
      <Fab
      onClick={() => {
window.scrollTo(0,0);

      }}
      variant="extended"
        sx={{ position: "fixed", bottom: "40px", right: "40px" }}
        size="small"
        color="primary"
        aria-label="add"
      >
        <KeyboardArrowUpIcon />
      </Fab>
    </Zoom>
  );
}

export default ScrallToTop;
