import React from 'react';
import './App.css';
import {AppRoutes} from './routes/routes';
import {Header,Footer} from './components';

function App() {
  return (
    <div className="App">
      <Header />
      <AppRoutes />
      <Footer />
    </div>
  );
}

export default App;
