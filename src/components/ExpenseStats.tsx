import React, { useMemo } from 'react';
import { Expense, CATEGORIES } from '../types';

interface ExpenseStatsProps {
  expenses: Expense[];
  allExpenses: Expense[];
}

export default function ExpenseStats({ expenses, allExpenses }: ExpenseStatsProps) {
  const stats = useMemo(() => {
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const totalAllExpenses = allExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    
    const categoryBreakdown = CATEGORIES.map(category => ({
      category,
      amount: expenses
        .filter(exp => exp.category === category)
        .reduce((sum, exp) => sum + exp.amount, 0),
      count: expenses.filter(exp => exp.category === category).length
    })).filter(stat => stat.amount > 0);

    const averageExpense = expenses.length > 0
      ? (totalExpenses / expenses.length).toFixed(2)
      : '0.00';

    const highestExpense = expenses.length > 0
      ? Math.max(...expenses.map(exp => exp.amount))
      : 0;

    return {
      totalExpenses: totalExpenses.toFixed(2),
      totalAllExpenses: totalAllExpenses.toFixed(2),
      categoryBreakdown,
      averageExpense,
      highestExpense: highestExpense.toFixed(2),
      expenseCount: expenses.length,
      allExpenseCount: allExpenses.length
    };
  }, [expenses, allExpenses]);

  return (
    <div className="space-y-6">
      {/* Total Expenses Card */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
        <p className="text-sm font-medium opacity-90">Total Expenses (Filtered)</p>
        <p className="text-3xl font-bold mt-2">₹{stats.totalExpenses}</p>
        <p className="text-xs opacity-75 mt-2">
          Total all: ₹{stats.totalAllExpenses}
        </p>
      </div>

      {/* Key Metrics */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Key Metrics</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center border-b pb-2">
            <span className="text-gray-600">Count</span>
            <span className="font-semibold text-gray-800">{stats.expenseCount}</span>
          </div>
          <div className="flex justify-between items-center border-b pb-2">
            <span className="text-gray-600">Average</span>
            <span className="font-semibold text-gray-800">₹{stats.averageExpense}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Highest</span>
            <span className="font-semibold text-gray-800">₹{stats.highestExpense}</span>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      {stats.categoryBreakdown.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">By Category</h3>
          
          <div className="space-y-3">
            {stats.categoryBreakdown.map(stat => {
              const percentage = (parseFloat(stats.totalExpenses) > 0)
                ? ((stat.amount / parseFloat(stats.totalExpenses)) * 100).toFixed(1)
                : '0';

              return (
                <div key={stat.category}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">{stat.category}</span>
                    <span className="text-sm font-semibold text-gray-800">
                      ₹{stat.amount.toFixed(2)} ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty State */}
      {stats.categoryBreakdown.length === 0 && expenses.length === 0 && (
        <div className="bg-gray-100 rounded-lg p-6 text-center">
          <p className="text-gray-500">No expenses to analyze</p>
        </div>
      )}
    </div>
  );
}
