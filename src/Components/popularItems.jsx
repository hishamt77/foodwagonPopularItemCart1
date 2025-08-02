import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router";
import { addToCart } from "../features/cart/cartSlice";

function PopularItems(props) {
  const dispatch = useDispatch()
  function handleClickAddToCart() {
    dispatch(addToCart(props))
  }

  const navigate = useNavigate();

  console.log(props.id)
  return (
    <>
      <article className='flex flex-col gap-4'>

        <Link state={{ product: props }} to={"/popularItems/" + props.id}><img src={props.image} alt="" /></Link>

        <div className='flex flex-col gap-1'>
          <h3 className='text-gray-800 font-bold'>{props.item}</h3>
          <div className='flex flex-row gap-1 items-center'>
            <img className='w-3' src="./images/icons/location.png" alt="" />
            <span className='text-[#FFB30E] text-md'>{props.place}</span>
          </div>
          <span className='text-gray-900 font-bold'>$ {props.price}</span>
        </div>
        {/* <Link state={{ product: props }}  to={"/cart"}><button onClick={handleClickAddToCart} className='text-sm font-bold inline-block py-2 bg-[#F17228] hover:bg-yellow-400 text-white rounded-lg w-60 text-center cursor-pointer' >{props.orderButton}</button></Link> */}
        {/* or */}
        <button className='text-sm font-bold inline-block py-2 bg-[#F17228] hover:bg-yellow-400 text-white rounded-lg w-60 text-center cursor-pointer'
          onClick={() => { handleClickAddToCart(); navigate("/cart"); }}> {props.orderButton}
           </button>

      </article>

    </>
  )
}
export default PopularItems;