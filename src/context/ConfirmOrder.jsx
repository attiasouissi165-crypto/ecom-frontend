import React, { useState, useContext } from "react";
import {
  Box,
  Button,
  Container,
  Typography,
  Paper,
  Divider,
  Stack,
} from "@mui/material";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { CartContext } from "./CartContext";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const { cartItem } = useContext(CartContext);

  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const totalAmount = cartItem.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      setError(error.message);
      return;
    }

    setError(null);

    try {
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/payment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentMethodId: paymentMethod.id,
          cart: cartItem,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSuccess(true);
      } else {
        setError(data.error || "حدث خطأ أثناء الدفع");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
       Your products in the basket:
      </Typography>
      <Stack spacing={2} sx={{ mb: 3, maxHeight: 200, overflowY: "auto", pr: 1 }}>
        {cartItem.map((item) => (
          <Box
            key={item.id}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              bgcolor: "#f9f9f9",
              p: 1.5,
              borderRadius: 2,
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            }}
          >
            <Typography sx={{ fontWeight: 500 }}>{item.title} × {item.quantity}</Typography>
            <Typography sx={{ fontWeight: 600, color: '#333' }}>
              ${(item.price * item.quantity).toFixed(2)}
            </Typography>
          </Box>
        ))}
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#111' }}>
Total: <Box component="span" color="#1976d2">${totalAmount.toFixed(2)}</Box>
      </Typography>

      <Box
        sx={{
          border: "1.5px solid #1976d2",
          borderRadius: 3,
          p: 2,
          mb: 3,
          backgroundColor: "#f0f7ff",
          transition: "border-color 0.3s",
          ":focus-within": {
            borderColor: "#125ea2",
            boxShadow: "0 0 8px rgba(25, 118, 210, 0.5)",
          },
        }}
      >
        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600, color: "#1976d2" }}>
     Enter your card details:
        </Typography>
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#424770",
                "::placeholder": {
                  color: "#aab7c4",
                },
              },
              invalid: {
                color: "#9e2146",
              },
            },
          }}
        />
      </Box>

      {error && (
        <Typography color="error" sx={{ mb: 2, fontWeight: "bold" }}>
          {error}
        </Typography>
      )}
      {success && (
        <Typography color="success.main" sx={{ mb: 2, fontWeight: "bold" }}>
       Payment completed successfully!
        </Typography>
      )}

      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{
          py: 1.8,
          fontWeight: "bold",
          fontSize: 16,
          borderRadius: 3,
          backgroundColor: "#1976d2",
          "&:hover": {
            backgroundColor: "#125ea2",
          },
          textTransform: "none",
          boxShadow: "0 4px 10px rgba(25, 118, 210, 0.4)",
        }}
      >
      Confirm payment
      </Button>
    </form>
  );
}

export default function ConfirmOrder() {
  return (
    <Container maxWidth="sm" sx={{ mt: 6, mb: 6 }}>
      <Paper elevation={6} sx={{ p: 5, borderRadius: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", color: "#1976d2" }}>
       Confirm order and payment
        </Typography>
        <Divider sx={{ mb: 4 }} />
        <Elements stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      </Paper>
    </Container>
  );
}