import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation } from "react-router";
import { addToCart } from "../features/cart/cartSlice";

function SinglePopularFood(){
    const location = useLocation();
  const {product}  = location.state;
   useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
const dispatch=useDispatch()
  function handleClickAddToCart(){
   dispatch(addToCart(product));
  }
  console.log(location.state)

  return (
    <>
     <section className="container mx-auto py-25 mt-20 grid grid-cols-2 gap-12 items-center">
                <img className="w-150 h-120" src={product.image} alt="" />
                <div>
                    <h1 className="text-3xl mb-4 font-semibold">{product.item}</h1>
                    <span className="text-2xl">{product.price}</span>
                    <br />
                     <span className='text-gray-400 text-md'>{product.place}</span>
                    <p className="mt-8 text-xl text-gray-900 ">{product.textDescription}</p>
                    <button onClick={handleClickAddToCart}>
                      <Link to="/cart"><button className="mt-5 text-sm font-bold inline-block py-2 bg-[#F17228] hover:bg-yellow-400 text-white rounded-lg w-60 text-center cursor-pointer">Add To Cart</button></Link>
                    </button>
                </div>
            </section>
    </>
   
  );
};

export default SinglePopularFood;