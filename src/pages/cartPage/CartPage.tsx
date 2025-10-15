import styles from "./CartPage.module.css";
import CartItem, { type CartItems } from "../../components/cartItem/CartItem";
// import cartDummy from "../../lib/dummyData/cartDummy";
import CartContainer from "../../components/cartContainer/CartContainer";
import CheckoutSummary from "../../components/checkoutSummary/CheckoutSummary";
import HeadLiner from "../../components/headLiner/HeadLiner";
import type { CartAction } from "../../App";

type CartProps = {
  cart: CartItems[];
  dispatch: React.ActionDispatch<[action: CartAction]>;
};

const CartPage = ({ cart, dispatch }: CartProps) => {
  console.log(cart);
  return (
    <div>
      <HeadLiner
        onClearCart={() => {
          dispatch({
            type: "CLEAR",
          });
        }}
      />
      <div className={styles.cartContent}>
        <CartContainer>
          {cart.map((item, index) => (
            <CartItem
              key={item.product.id}
              product={item.product}
              quantity={item.quantity}
              onRemoveFromCart={() => {
                dispatch({
                  type: "DELETE",
                  id: item.product.id,
                });
              }}
              onDecreaseQuantity={() => {
                dispatch({
                  type: "DECREASE",
                  id: item.product.id,
                });
              }}
              onIncreaseQuantity={() => {
                dispatch({
                  type: "INCREASE",
                  id: item.product.id
                })
              }}
            />
          ))}
        </CartContainer>
        <CheckoutSummary
          header="Order Summary"
          subtotal={{ title: "Subtotal", subtotalAmount: 100 }}
          discount={{ label: "Discount", discountAmount: -10 }}
          deliveryFee={{ label: "Delivery Fee", deliveryFeeAmount: 5 }}
          total={{ label: "Total", totalAmount: 95 }}
          onCheckout={() => console.log("Proceed to checkout")}
        />
      </div>
    </div>
  );
};

export default CartPage;
