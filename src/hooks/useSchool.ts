import { useContext } from "react";
import SchoolContext from "../context/SchoolProvider";

export const useSchool = () => {
  const context = useContext(SchoolContext);

  if (context === null) {
    throw new Error("useSchool must be used within SchoolProvider");
  }

  return context;
};

export default useSchool;