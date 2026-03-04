import { Box, Paper, Typography } from "@mui/material";
import React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

function LinksHeader3({title}) {
  return (
    <Box
      sx={{
         ":hover .show_when_haver": { display: "block" },
        ":hover": {color:"red" , cursor: "pointer"},
        position: "relative",
        display: "flex",
        alignItems: "center",
       
      }}
    >
      <Typography  variant="body1">{title}</Typography>
      <ExpandMoreIcon sx={{ ml: 1, fontSize: "16px" }} />
      <Box
        className="show_when_haver"
        sx={{
          position: "absolute",
          top: "100%",
          transform: "translatex(-50%)",
          minWidth: "170px",
          left: "50%",
          display: "none",
       zIndex:"2" }}
      >
        <Paper sx={{ mt: 2  }}>
          <nav aria-label="secondary mailbox folders">
            <List>
              <ListItem disablePadding>
                <ListItemButton
                  sx={{
                    p: 0,
                    px: 1.5,
                  }}
                >
                  <ListItemText
                    sx={{
                      "&.MuiTypography-root": {
                        fontSize: "15px",
                        fontWeight: 300,
                      },
                    }}
                    primary="Dashboard"
                  />
                </ListItemButton>
              </ListItem>

              <ListItem
                sx={{
                  position: "relative",
                  ":hover .sub_link": { display: "block" },
                }}
                disablePadding
              >
                <ListItemButton
                  sx={{
                    p: 0,
                    px: 1.5,
                  }}
                >
                  <ListItemText
                    sx={{
                      "&.MuiTypography-root": {
                        fontSize: "15px",
                        fontWeight: 300,
                      },
                    }}
                    primary="products"
                  />
                  <Box flexGrow={1} />
                  <ArrowForwardIosIcon sx={{ fontSize: 13 }} />
                </ListItemButton>
                <Box
                  className="sub_link"
                  sx={{
                    position: "absolute",
                    top: "0",
                    transform: "translatey(auto)",
                    left: "100%",
                    display: "none",
                  }}
                >
                  <Paper sx={{ ml: 1, minWidth: "150px" }}>
                    <List>
                      <ListItem disablePadding>
                        <ListItemButton sx={{ display: "flex", p: 0, px: 1.5 }}>
                          <ListItemText
                            sx={{
                              "&.MuiTypography-root": {
                                fontSize: "15px",
                                fontWidth: 300,
                              },
                            }}
                            primary="Add Product"
                          />
                          <Box flexGrow={1} />
                        </ListItemButton>
                      </ListItem>
                      <ListItem disablePadding>
                        <ListItemButton sx={{ display: "flex", p: 0, px: 1.5 }}>
                          <ListItemText
                            sx={{
                              "&.MuiTypography-root": {
                                fontSize: "15px",
                                fontWidth: 300,
                              },
                            }}
                            primary="Edit Product"
                          />
                          <Box flexGrow={1} />
                        </ListItemButton>
                      </ListItem>
                    </List>
                  </Paper>
                </Box>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton
                  sx={{
                    p: 0,
                    px: 1.5,
                  }}
                >
                  <ListItemText
                    sx={{
                      "&.MuiTypography-root": {
                        fontSize: "15px",
                        fontWeight: 300,
                      },
                    }}
                    primary="Orders"
                  />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton
                  sx={{
                    p: 0,
                    px: 1.5,
                  }}
                >
                  <ListItemText
                    sx={{
                      "&.MuiTypography-root": {
                        fontSize: "15px",
                        fontWeight: 300,
                      },
                    }}
                    primary="Profile"
                  />
                </ListItemButton>
              </ListItem>
            </List>
          </nav>
        </Paper>
      </Box>
    </Box>
  );
}

export default LinksHeader3;
