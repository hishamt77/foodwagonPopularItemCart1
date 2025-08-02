
import CartItems from "../Components/cartItems";
import { useEffect } from "react";
import { useSelector } from "react-redux";

function Cart() {
    // scroll to above
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

    const cartItems = useSelector((state) => state.cart.items);
    const total = cartItems.reduce((acc, items) => acc + items.price * items.quantity, 0);

   
    return (
        <>
            <section className="container mx-auto py-16">
                <h2 className="text-4xl font-bold text-orange-400 ">My Cart</h2>
                {/* cart items */}
                <div className="mt-8 flex flex-col gap-4">
                    {
                        cartItems.length > 0 ? ( cartItems.map((product) => (
                    <CartItems key={product.id} product={product} />
                    ))
                    ) : (
                    <p className="text-gray-500">No items in cart.</p>
        )}
                
            </div>
            <button className="w-full  bg-orange-400 p-2 text-white font-semibold rounded-sm mt-16">Checkout $ {total}</button>
        </section >
        </>
    )
}
export default Cart;