import React, { useContext } from "react";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  Stack,
  Button,
  Divider,
  Container,
} from "@mui/material";
import { Add, Remove, Delete } from "@mui/icons-material";
import { CartContext } from "./CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cartItem, increaseQuantity, decreaseQuantity, removeFromCart } =
    useContext(CartContext);
  const navigate = useNavigate();
  const Total = cartItem.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (


    <Container>
   <Box sx={{ p: 4, minHeight: "100vh", bgcolor: "#f5f5f5" }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: "bold" }}>
        Shopping Cart
      </Typography>

      {cartItem.length === 0 ? (
        <Typography>Your cart is empty.</Typography>
      ) : (
        <Stack spacing={3}>
          {cartItem.map((item) => (
            <Card
              key={item.id}
              sx={{
                display: "flex",
                p: 2,
                alignItems: "center",
                borderRadius: 3,
              }}
            >
              <CardMedia
                component="img"
                image={item.thumbnail}
                sx={{
                  width: 120,
                  height: 120,
                  borderRadius: 2,
                }}
              />

              <CardContent sx={{ flex: 1 }}>
                <Typography variant="h6">{item.title}</Typography>
                <Typography color="text.secondary">${item.price}</Typography>

                <Stack direction="row" alignItems="center" spacing={1} mt={2}>
                  <IconButton
                    onClick={() => decreaseQuantity(item.id)}
                    sx={{ bgcolor: "#eee" }}
                  >
                    <Remove />
                  </IconButton>

                  <Typography>{item.quantity}</Typography>

                  <IconButton
                    onClick={() => increaseQuantity(item.id)}
                    sx={{ bgcolor: "#eee" }}
                  >
                    <Add />
                  </IconButton>
                </Stack>
              </CardContent>

              <IconButton color="error" onClick={() => removeFromCart(item.id)}>
                <Delete />
              </IconButton>
            </Card>
          ))}

          <Divider />

          <Box
            sx={{
              bgcolor: "white",
              p: 3,
              borderRadius: 3,
              boxShadow: 2,
            }}
          >
            <Stack direction="row" justifyContent="space-between" mb={2}>
              <Typography variant="h6">Total:</Typography>
              <Typography variant="h6">${Total.toFixed(2)}</Typography>
            </Stack>

            <Button
              variant="contained"
              fullWidth
              sx={{
                bgcolor: "#1976d2",
                py: 1.3,
                borderTopLeftRadius: "8px",
                borderTopRightRadius: "8px",
                "&:hover": { bgcolor: "#125ea2" },
              }}
              onClick={() => navigate("/confirm-order")}
            >
              Place Order
            </Button>
          </Box>
        </Stack>
      )}
    </Box>
    </Container>
 
  );
}

export default Cart;
