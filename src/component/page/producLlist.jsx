import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActionArea,
  Button,
  CardActions,
  Container,
} from "@mui/material";
import { Link } from "react-router-dom";
import { Check } from "@mui/icons-material";
import { CartContext } from "../../context/CartContext";

const ProductsList = () => {
  const url = "http://localhost:7000";
  const [products, setProducts] = useState([]);
  const { addToCart, cartItem } = useContext(CartContext);

  useEffect(() => {
    axios.get(`${url}/api/product/list`).then((res) => {
      if (res.data.success) setProducts(res.data.data);
    });
  }, []);

  const isProductInCart = (productId) => {
    return cartItem.some((item) => item.id === productId);
  };

  const handleAddToCart = (product) => {
    if (!isProductInCart(product._id)) {
      addToCart({
        id: product._id,
        title: product.name,
        price: product.price,
        thumbnail: `${url}/images/${product.images[0]}`,
      });
    }
  };

  return (
    <Container>
      <Grid container spacing={4} padding={4}>
        {products.map((product) => (
          <Grid item key={product._id} xs={12} sm={6} md={4}>
            <Card>
              <CardActionArea component={Link} to={`/product/${product._id}`}>
                <CardMedia
                  component="img"
                  height="200"
                  image={`${url}/images/${product.images[0]}`}
                  alt={product.name}
                />

                <CardContent>
                  <Typography gutterBottom variant="h6">
                    {product.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {product.description}
                  </Typography>
                  <Typography variant="subtitle1" fontWeight="bold">
                    ${product.price}
                  </Typography>
                </CardContent>
              </CardActionArea>

              <CardActions>
                <Button
                  fullWidth
                  variant="contained"
                  disabled={isProductInCart(product._id)}
                  onClick={() => handleAddToCart(product)}
                  sx={{
                    bgcolor: isProductInCart(product._id)
                      ? "#4caf50"
                      : "#1976d2",
                    py: 1.3,
                    borderRadius: 2,
                    "&:hover": {
                      bgcolor: isProductInCart(product._id)
                        ? "#45a049"
                        : "#125ea2",
                    },
                  }}
                  startIcon={isProductInCart(product._id) ? <Check /> : null}
                >
                  {isProductInCart(product._id)
                    ? "Added To Cart"
                    : "Add To Cart"}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default ProductsList;
