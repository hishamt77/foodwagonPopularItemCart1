import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes , Route} from "react-router";
import './index.css'
import App from './App.jsx'
import SinglePopularFood from './Routes/singlePopularFoodPage.jsx';
import Layout from './Routes/layout.jsx';
import Cart from './Routes/cart.jsx';
import store from './app/store'
import { Provider } from 'react-redux'


createRoot(document.getElementById('root')).render(
  <Provider store={store}>
   <BrowserRouter>
    <Routes>
      <Route element={<Layout/>}>
      <Route index element={<App/>}/>
        <Route path="/popularItems/:foodId" element={<SinglePopularFood/>} />
        <Route path="/cart" element={<Cart/>} />
      </Route>
    </Routes>
  </BrowserRouter>
  </Provider>,
)
