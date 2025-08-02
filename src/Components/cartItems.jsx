import { useDispatch } from "react-redux"
import { decrementItem, incrementItem, removeItem } from "../features/cart/cartSlice"

function CartItems({ product }) {
    const dispatch = useDispatch()
    function handleClickToIncr() {
        dispatch(incrementItem(product))
    }
    function handleClickToDecr() {
        dispatch(decrementItem(product))
    }
    function handleClickToDelete() {
        dispatch(removeItem(product))
    }

    return (
        <>
            <article className="p-4 rounded-sm shadow flex flex-row justify-between items-start">
                <img className="w-20 aspect-square rounded-sm object-contain" src={product.image} alt="" />
                <h3 className="text-md font-semibold">{product.item}</h3>
                <span>{product.price}</span>
                <div className="flex flex-row items-center gap-1 ">
                    <button onClick={ handleClickToIncr} className="bg-yellow-400 text-white w-6 h-6 rounded-sm  text-sm">+</button>
                    <span className="text-center text-sm w-6 h-6">{product.quantity}</span>
                    <button onClick={handleClickToDecr} className="bg-yellow-400 text-white w-6 h-6 rounded-sm  text-sm">-</button>
                    <button onClick={handleClickToDelete} className="bg-yellow-400 text-white font-semibold  h-8 rounded-sm  text-sm text-center px-3 ml-5">Delete From cart</button>
                </div>
            </article></>
    )
}
export default CartItems