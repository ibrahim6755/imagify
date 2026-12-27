import { useState } from "react";
import { AppContext } from "./appContext";

const AppContextProvider = (props) => {
  const [user, setUser] = useState(null);

  const value = {
    user,
    setUser,
  };
  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default AppContextProvider;
