import React from 'react';
import { Card } from '@/components/ui/card';
import { CheckCircle, Clock, AlertCircle, TrendingUp } from 'lucide-react';

interface TodoStatsProps {
  total: number;
  completed: number;
  active: number;
}

export const TodoStats: React.FC<TodoStatsProps> = ({ total, completed, active }) => {
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const stats = [
    {
      label: 'Total Tasks',
      value: total,
      icon: <AlertCircle className="h-5 w-5 text-blue-600" />,
      color: 'bg-blue-50 border-blue-200'
    },
    {
      label: 'Completed',
      value: completed,
      icon: <CheckCircle className="h-5 w-5 text-green-600" />,
      color: 'bg-green-50 border-green-200'
    },
    {
      label: 'Active',
      value: active,
      icon: <Clock className="h-5 w-5 text-orange-600" />,
      color: 'bg-orange-50 border-orange-200'
    },
    {
      label: 'Completion Rate',
      value: `${completionRate}%`,
      icon: <TrendingUp className="h-5 w-5 text-purple-600" />,
      color: 'bg-purple-50 border-purple-200'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <Card key={index} className={`p-4 border-2 ${stat.color}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
            {stat.icon}
          </div>
        </Card>
      ))}
    </div>
  );
};