import { Link } from "react-router-dom";
//import { useCartContext } from "../../context/CartContext/useCartContext";

export const Nav = () => {
    //const { getTotalItems } = useCartContext();

    return (
        <nav>
            <ul>
                <li>
                    <Link to={"/"}>Home</Link>
                </li>
                <li>
                    <Link to={"/category/mtb"}>Mountain Bike</Link>
                </li>
                
            </ul>
        </nav>

    );
};