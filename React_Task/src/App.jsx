import React from 'react';
import { Button } from './Components/Button';
import { Home } from  './Pages/About';

export const App = () => {
  return (
    <>
      <h1>app</h1>
      <Button style={{ background: 'red', color: 'white' }} name={'login'} />
      <Home />
      <About />
    </>
  );
};