import  { createContext, useState } from "react";

const MyContext = createContext();

const MyProvider = ({ children }) => {
  const [openProductDetailsModel, setOpenProductDetailsModel] = useState(false);
  const [maxWidth, setMaxWidth] = useState("md");
  const [fullWidth, setFullWidth] = useState(true);

  const handleCloseProductDetailsModel = () => {
    setOpenProductDetailsModel(false);
  };

  const values = {
    openProductDetailsModel,
    setOpenProductDetailsModel,
    fullWidth,
    maxWidth,
    handleCloseProductDetailsModel,
  };

  return (
    <MyContext.Provider value={values}>
      {children}
    </MyContext.Provider>
  );
};

export { MyContext, MyProvider };
