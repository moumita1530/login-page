import { createContext, useState } from "react";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <DataContext.Provider value={{ selectedUser, setSelectedUser }}>
      {children}
    </DataContext.Provider>
  );
};
