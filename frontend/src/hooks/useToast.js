import { useContext } from "react";
import ToastContext from "../context/toastContext";

const useToast = () => {
  const showToast = useContext(ToastContext);

  if (!showToast) {
    throw new Error("useToast must be used within a ToastProvider");
  }

  return showToast;
};

export default useToast;
