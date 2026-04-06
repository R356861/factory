import { createContext, useState } from "react";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [inventory, setInventory] = useState([]);
  const [orders, setOrders] = useState([]);

  return (
    <DataContext.Provider value={{ inventory, setInventory, orders, setOrders }}>
      {children}
    </DataContext.Provider>
  );
};