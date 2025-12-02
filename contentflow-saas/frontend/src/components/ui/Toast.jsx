import React from "react";
import { useAuth } from "../../context/AuthContext";
import { CheckCircle, XCircle, X } from "lucide-react";

const Toast = () => {
  const { toast, hideToast } = useAuth();

  if (!toast.show) return null;

  const bg = {
    success: "bg-green-50 border-green-200",
    error: "bg-red-50 border-red-200",
    warning: "bg-yellow-50 border-yellow-200",
    info: "bg-blue-50 border-blue-200",
  };

  const text = {
    success: "text-green-800",
    error: "text-red-800",
    warning: "text-yellow-800",
    info: "text-blue-800",
  };

  const icon = {
    success: <CheckCircle className="h-5 w-5 text-green-500" />,
    error: <XCircle className="h-5 w-5 text-red-500" />,
    warning: <XCircle className="h-5 w-5 text-yellow-500" />,
    info: <CheckCircle className="h-5 w-5 text-blue-500" />,
  };

  return (
    <div className="fixed top-5 right-5 z-50">
      <div
        className={`flex items-center gap-3 p-3 rounded-lg border ${
          bg[toast.type]
        } ${text[toast.type]} shadow-lg max-w-sm animate-fade-in`}
      >
        <div>{icon[toast.type]}</div>
        <div className="text-sm font-medium">{toast.message}</div>
        <button
          onClick={hideToast}
          className="ml-3 text-gray-500 hover:text-gray-700"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;
