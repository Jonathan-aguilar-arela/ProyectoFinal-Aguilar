import { CartContext } from "../context/CartContext"
import { useState } from "react"

function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  const getProductsQuantity = () => {
    return cart.reduce((acc, current) => acc + current.count, 0)
  }

  const addToCart = (product) => {
    const productInCart = cart.find((prod) => prod.id === product.id)

    if (productInCart) {
      setCart(
        cart.map((prod) =>
          prod.id === product.id
            ? { ...prod, count: prod.count + product.count }
            : prod
        )
      )
    } else {
      setCart([...cart, product])
    }
  }

  const increaseProduct = (id) => {
    setCart(
      cart.map((prod) =>
        prod.id === id
          ? { ...prod, count: prod.count + 1 }
          : prod
      )
    )
  }

  const deleteProduct = (id) => {
    setCart(cart.filter((prod) => prod.id !== id))
  }

  const clearCart = () => {
    setCart([])
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        getProductsQuantity,
        addToCart,
        increaseProduct,
        deleteProduct,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider