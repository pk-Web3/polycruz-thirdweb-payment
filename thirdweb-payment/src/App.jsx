import { useState } from 'react'
import './App.css'
import { ThirdwebProvider } from "thirdweb/react";
import { client } from "./client/thirdwebClient";
import PaymentComponent from "./PaymentComp";

function App() {

  return (
    <ThirdwebProvider client={client}>
      <PaymentComponent />
    </ThirdwebProvider>
  )
}

export default App
