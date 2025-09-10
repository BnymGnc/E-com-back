import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import Navbar from './Components/Navbar'
import { store } from './store/store';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor } from './store/store';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>  
     <PersistGate loading={null} persistor={persistor}>
    <Provider store={store}>
      <App />
    </Provider>
    </PersistGate>
    </BrowserRouter>
  </React.StrictMode>
);
