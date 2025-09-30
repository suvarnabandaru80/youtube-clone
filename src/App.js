import { Provider } from 'react-redux';
import './App.css';
import Body from './components/Body';
import Header from './components/Header';
import store from './utils/store';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Mainconatiner from './components/Mainconatiner';
import Watchpage from './components/Watchpage';

const appRouter=createBrowserRouter([{
   path:"/",
   element:<Body/>,
   children:[
    {
      index:true,
      element:<Mainconatiner/>
    },
    {
    path:"watch",
    element:<Watchpage/>
    }
   ]
}])

function App() {
  return (
    <Provider store={store}>
      <div>
    <Header/>
    <RouterProvider router={appRouter}/>
    </div>
    </Provider>  
    );
}

export default App;
