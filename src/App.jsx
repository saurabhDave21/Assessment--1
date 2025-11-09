import React, { useState } from 'react'
import Nav from './Components/Nav'
import BuyForm from './Components/BuyForm'
import { Activity } from 'react';

const App = () => {
   const [PurchaseOrder, setPurchaseOrder] = useState(false);
  return (
    <>
      {!PurchaseOrder &&
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", flexDirection: "column", gap: "20px" }}>
          <h2>Welcome to OwnAI Purchase Order System</h2>
          <button
            onClick={() => setPurchaseOrder(true)}
            style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
          >
            Create New Purchase Order
          </button>
        </div>
      }
      {PurchaseOrder && <Nav setPurchaseOrder={setPurchaseOrder} PurchaseOrder={PurchaseOrder}/>}
      {PurchaseOrder && <BuyForm/>}
    </>
  )
}

export default App