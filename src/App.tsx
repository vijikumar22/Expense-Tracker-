import React, { useState, useEffect } from 'react';
import { Expense, Category } from './types';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseFilter from './components/ExpenseFilter';
import ExpenseStats from './components/ExpenseStats';

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    // Load expenses from localStorage
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: '',
    end: ''
  });

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  // Add new expense
  const handleAddExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString()
    };
    setExpenses([newExpense, ...expenses]);
  };

  // Delete expense
  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  // Edit expense
  const handleEditExpense = (updatedExpense: Expense) => {
    setExpenses(expenses.map(expense =>
      expense.id === updatedExpense.id ? updatedExpense : expense
    ));
  };

  // Filter expenses based on category, search, and date range
  const filteredExpenses = expenses.filter(expense => {
    const categoryMatch = selectedCategory === 'All' || expense.category === selectedCategory;
    const searchMatch = expense.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    let dateMatch = true;
    if (dateRange.start) {
      dateMatch = dateMatch && new Date(expense.date) >= new Date(dateRange.start);
    }
    if (dateRange.end) {
      dateMatch = dateMatch && new Date(expense.date) <= new Date(dateRange.end);
    }

    return categoryMatch && searchMatch && dateMatch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
            💰 Expense Tracker
          </h1>
          <p className="text-gray-600 mt-2">Manage and track your expenses efficiently</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Left Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Add Expense Form */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Add New Expense</h2>
              <ExpenseForm onAddExpense={handleAddExpense} />
            </div>

            {/* Filter Section */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Filter</h2>
              <ExpenseFilter
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
              />
            </div>

            {/* Expense List */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Expenses ({filteredExpenses.length})
              </h2>
              <ExpenseList
                expenses={filteredExpenses}
                onDelete={handleDeleteExpense}
                onEdit={handleEditExpense}
              />
            </div>
          </div>

          {/* Statistics - Right Side */}
          <div>
            <ExpenseStats expenses={filteredExpenses} allExpenses={expenses} />
          </div>
        </div>
      </div>
    </div>
  );
}
