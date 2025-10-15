import ProductCard from "../../components/productCard/ProductCard";
import ProductCardContainer from "../../components/productCardContainer/ProductCardContainer";
import productsDummy from "../../lib/dummyData/productsDummy";
import type { CartItems } from "../../components/cartItem/CartItem";
import type { CartAction } from "../../App";

type IndexProps = {
cart: CartItems[],
  dispatch: React.ActionDispatch<[action: CartAction]>;
};

const Index = ({ dispatch }: IndexProps) => {
  return (
    <div>
      <ProductCardContainer>
        {productsDummy.map((product) => (
          <ProductCard
            key={product.id}
            inStock={product.inStock}
            image={product.image}
            productName={product.productName}
            price={product.price}
          handleAddToCart={() =>
          {
            dispatch({
              type: "ADD",
              newItem: {
                product: product,
                quantity: 1
              }
            })
          }
          }
          />
        ))}
      </ProductCardContainer>
    </div>
  );
};

export default Index;