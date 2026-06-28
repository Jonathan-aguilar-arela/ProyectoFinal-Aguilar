import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { useNavigate } from "react-router"
import EmptyCart from "./EmptyCart"

function CartContainer() {
  const { cart, increaseProduct, deleteProduct } = useContext(CartContext)
  const navigate = useNavigate()

  if (cart.length === 0) {
    return <EmptyCart />
  }

  return (
    <div className="px-5 mt-5">
      <ul className="list bg-base-100 rounded-box shadow-md">
        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
          Tu carrito
        </li>

        {cart.map((prod) => (
          <li key={prod.id} className="list-row">
            <div>
              <img
                className="size-10 rounded-box"
                src={prod.image}
                alt={prod.name}
              />
            </div>

            <div>
              <div>{prod.name}</div>

              <div className="text-xs uppercase font-semibold opacity-60">
                x {prod.count}
              </div>
            </div>

            <button
              className="btn btn-square btn-ghost text-2xl"
              onClick={() => increaseProduct(prod.id)}
            >
              +
            </button>

            <button
              className="btn btn-square btn-ghost text-2xl"
              onClick={() => deleteProduct(prod.id)}
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>

      <button
        className="bg-black text-white px-4 py-2 rounded mt-5"
        onClick={() => navigate("/checkout")}
      >
        ir al checkout
      </button>
    </div>
  )
}

export default CartContainer