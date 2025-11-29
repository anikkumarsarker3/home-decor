
import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../Pages/Home";
import MainLayouts from "../Layouts/MainLayouts";
import Products from "../Pages/Products";
import Errorpage from "../Pages/Errorpage";
import WishList from "../Pages/WishList";
import ProductDetails from "../Pages/ProductDetails";
const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayouts,
        errorElement: <Errorpage />,
        hydrateFallbackElement: <p>Loading...</p>,
        children: [
            {
                path: '/',
                Component: Home,
                // loader: () => fetch('./furnitureData.json')
            },
            {
                path: '/products',
                Component: Products
            },
            {
                path: '/wishlist',
                Component: WishList
            },
            {
                path: '/productdetails/:id',
                Component: ProductDetails
            },
        ]
    },

]);
export default router;