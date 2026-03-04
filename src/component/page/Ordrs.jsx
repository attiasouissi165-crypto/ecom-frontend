
import { usePlaceOrderMutation, useGetUserOrdersQuery } from "../../api/apiSlice";

const Orders = () => {
  const [placeOrder] = usePlaceOrderMutation();
  const { data: orders, isLoading } = useGetUserOrdersQuery();

  const handlePlaceOrder = async () => {
    try {
      const result = await placeOrder({ productId: "123", quantity: 2 }).unwrap();
      console.log("Order placed:", result);
    } catch (err) {
      console.error("Error placing order:", err);
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <button onClick={handlePlaceOrder}>Place Order</button>
      <pre>{JSON.stringify(orders, null, 2)}</pre>
    </div>
  );
};

export default Orders;