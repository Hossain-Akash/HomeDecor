import { createBrowserRouter } from 'react-router';
import App from '../App';
import Home from '../Pages/Home';
import Products from '../Pages/Products';
import MainLayout from '../Layouts/MainLayout';
import ErrorPage from '../Pages/ErrorPage';
import Wishlist from '../Pages/Wishlist';
import ProductDetails from '../Pages/ProductDetails';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        hydrateFallbackElement: <p>Loading...</p>,
        Component: Home,
      },
      {
        path: '/products',
        Component: Products,
      },
      {
        path: 'wishlist',
        Component: Wishlist,
      },
      {
        path: '/product/:id',
        Component: ProductDetails,
      },
    ],
  },
]);
