import {
  Box,
  Container,
  Divider,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
import ElectricBoltIcon from "@mui/icons-material/ElectricBolt";
import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import CreditScoreIcon from "@mui/icons-material/CreditScore";

import "../../theme";

export default function IconSection() {
    const theme = useTheme()
  return (
    <Container sx={{ mt:3, bgcolor: theme.palette.mode == "dark" ? "#000" : "#fff" }}>
      <Stack
        sx={{ flexWrap: "wrap" }}
        direction={"row"}
        alignItems={"center"}
        divider={
          useMediaQuery("(min-width:600px)") ? (
            <Divider orientation="vertical" flexItem />
          ) : (
            "null"
          )
        }
      >
        <MyBox
          icon={<ElectricBoltIcon />}
          title={"Fast Delivery"}
          subTitle={"Start"}
        />
        <MyBox
          icon={<AccessAlarmIcon />}
          title={"Money Guarantee "}
          subTitle={"7 Days Back"}
        />
        <MyBox
          icon={<WorkspacePremiumIcon />}
          title={"365 Days"}
          subTitle={"Secure system"}
        />
        <MyBox
          icon={<CreditScoreIcon />}
          title={"Payment"}
          subTitle={"For free return"}
        />
      </Stack>
    </Container>
  );
}
const MyBox = ({ icon, title, subTitle }) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        width: 250,
        display: "flex",
        flexGrow: 1,
        alignItems: "center",
        gap: 3,
        py: 2,
        justifyContent: useMediaQuery("(min-width:600px)") ? "center" : "left",
      }}
    >
      {icon}
      <Box>
        <Typography variant="body1"> {title}</Typography>
        <Typography
          sx={{ color: theme.palette.text.secondary, fontWeight: 300, my: 1 }}
          variant="body1"
        >
          {subTitle}
        </Typography>
      </Box>
    </Box>
  );
};
