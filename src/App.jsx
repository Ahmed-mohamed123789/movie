
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import Navbar from './component/NavBar/NavBar'
import LayOut from './component/LayOut/LayOut';
import Home from './component/Home/Home';
import WatshList from './component/WatshList/WatshList';
import EmptyWatchlist from './component/EmptyWatchlist/EmptyWatchlist';
import DetailsMovie from './component/DetailsMovie/DetailsMovie';

const router = createBrowserRouter([
  {
    path: "/",
    element: <LayOut />, 
    children: [
      { index: true, element: <Home /> },
      {path:"watchlist",element:<WatshList />},
      {path:"movie/:id",element:<DetailsMovie />},

    ],
  },
]);
function App() {

  return <RouterProvider router={router} />;

}

export default App
