import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-black/10 to-white/30 backdrop-blur-sm">
        <div className="w-full max-w-xs mx-4 bg-white/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-lg flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary-600 to-blue-600 flex items-center justify-center text-white font-bold">
              CF
            </div>
            <div>
              <p className="text-slate-900 dark:text-slate-100 font-semibold">
                ContentFlow
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Verifying session
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <div className="h-3 w-3 rounded-full bg-primary-600 animate-[pulse_1.2s_ease-in-out_infinite]"></div>
            <div className="h-3 w-3 rounded-full bg-primary-400 animate-[pulse_1.2s_ease-in-out_0.2s_infinite]"></div>
            <div className="h-3 w-3 rounded-full bg-primary-200 animate-[pulse_1.2s_ease-in-out_0.4s_infinite]"></div>
          </div>

          <div className="w-full mt-3">
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-primary-600 to-blue-500 w-1/3 animate-[shimmer_1.6s_linear_infinite]"></div>
            </div>
            <p className="mt-2 text-xs text-slate-500 text-center">
              Checking authentication — please wait
            </p>
          </div>
        </div>

        <style>{`
          @keyframes shimmer {
            0% { transform: translateX(-120%); }
            100% { transform: translateX(120%); }
          }
          @keyframes pulse {
            0%,100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.15); }
          }
        `}</style>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
