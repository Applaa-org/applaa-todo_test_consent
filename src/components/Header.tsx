import React from 'react';
import { CheckSquare } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl shadow-lg border-b border-gray-200/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <CheckSquare className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
              TaskMaster
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <span className="text-gray-700 font-medium">Organize • Complete • Achieve</span>
          </div>
        </div>
      </div>
    </header>
  );
};