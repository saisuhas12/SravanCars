import React from "react";

export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-slate-900/80 rounded-2xl overflow-hidden border border-slate-800 animate-pulse flex flex-col h-full">
      <div className="w-full h-52 bg-slate-800" />
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex justify-between items-start mb-2">
            <div className="h-6 bg-slate-800 rounded w-2/3" />
            <div className="h-5 bg-slate-800 rounded w-1/4" />
          </div>
          <div className="h-4 bg-slate-800/60 rounded w-1/2 mb-4" />
          
          <div className="grid grid-cols-3 gap-2 my-3">
            <div className="h-8 bg-slate-800/80 rounded-lg" />
            <div className="h-8 bg-slate-800/80 rounded-lg" />
            <div className="h-8 bg-slate-800/80 rounded-lg" />
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
          <div className="h-7 bg-slate-800 rounded w-1/3" />
          <div className="h-9 bg-slate-800 rounded-lg w-1/3" />
        </div>
      </div>
    </div>
  );
};
