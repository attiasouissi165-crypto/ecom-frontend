import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  Button,
  Box,
  Divider,
  Stack,
} from "@mui/material";
import { Check } from "@mui/icons-material";
import { CartContext } from "../../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const url = "http://localhost:7000";
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const { addToCart, cartItem } = useContext(CartContext);

  useEffect(() => {
    axios.get(`${url}/api/product/list`).then((res) => {
      if (res.data.success) {
        const p = res.data.data.find((prod) => prod._id === id);
        setProduct(p);
        if (p && p.images.length > 0) {
          setMainImage(p.images[0]);
        }
      }
    });
  }, [id]);

  const isProductInCart = (productId) => {
    return cartItem.some((item) => item.id === productId);
  };

  const handleAddToCart = () => {
    if (!isProductInCart(product._id)) {
      addToCart({
        id: product._id,
        title: product.name,
        price: product.price,
        thumbnail: `${url}/images/${mainImage}`,
      });
    }
  };

  if (!product)
    return (
      <Typography align="center" mt={10}>
        Loading...
      </Typography>
    );

  return (
    <Container sx={{ py: 5 }}>
      <Grid container spacing={4}>
        {/* Left Side: Main Image and Thumbnails */}
        <Grid item xs={12} md={6}>
          {/* Main Image */}
          <Card
            sx={{
              mb: 2,
              borderRadius: 2,
              overflow: "hidden",
              boxShadow: 3,
            }}
          >
            <CardMedia
              component="img"
              height="500"
              image={`${url}/images/${mainImage}`}
              alt={product.name}
              sx={{ objectFit: "cover" }}
            />
          </Card>

          {/* Thumbnail Images */}
          <Stack direction="row" spacing={1} sx={{ overflowX: "auto" }}>
            {product.images.map((img, idx) => (
              <Card
                key={idx}
                onClick={() => setMainImage(img)}
                sx={{
                  cursor: "pointer",
                  border:
                    mainImage === img ? "3px solid #1976d2" : "1px solid #ddd",
                  transition: "border 0.3s",
                  minWidth: 80,
                  "&:hover": { borderColor: "#1976d2" },
                }}
              >
                <CardMedia
                  component="img"
                  height="80"
                  image={`${url}/images/${img}`}
                  alt="thumbnail"
                  sx={{ objectFit: "cover" }}
                />
              </Card>
            ))}
          </Stack>
        </Grid>

        {/* Right Side: Product Details */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
            {product.name}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography
            variant="h6"
            sx={{ color: "#ff9800", fontWeight: "bold", mb: 1 }}
          >
            Price: ${product.price}
          </Typography>

          <Typography variant="subtitle2" sx={{ color: "#666", mb: 3 }}>
            Category: <strong>{product.category}</strong>
          </Typography>

          <Typography
            variant="body1"
            sx={{ mb: 3, lineHeight: 1.6, color: "#555" }}
          >
            {product.description}
          </Typography>

          <Divider sx={{ my: 3 }} />

          {/* Add to Cart Button */}
          <Button
            fullWidth
            variant="contained"
            disabled={isProductInCart(product._id)}
            onClick={handleAddToCart}
            sx={{
              py: 1.5,
              fontSize: "1rem",
              borderRadius: 2,
              fontWeight: "bold",
              bgcolor: isProductInCart(product._id) ? "#4caf50" : "#1976d2",
              "&:hover": {
                bgcolor: isProductInCart(product._id) ? "#45a049" : "#125ea2",
              },
            }}
            startIcon={isProductInCart(product._id) ? <Check /> : null}
          >
            {isProductInCart(product._id) ? "Added to Cart" : "Add to Cart"}
          </Button>

          {/* Stock Info */}
          <Box
            sx={{
              mt: 3,
              p: 2,
              bgcolor: "#f5f5f5",
              borderRadius: 2,
              textAlign: "center",
            }}
          >
            <Typography variant="subtitle2" sx={{ color: "#4caf50" }}>
              ✓ In Stock
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductDetails;
