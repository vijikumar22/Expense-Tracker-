import React, { useState } from 'react';
import { Expense, CATEGORY_COLORS, CATEGORIES } from '../types';

interface ExpenseItemProps {
  expense: Expense;
  onDelete: (id: string) => void;
  onEdit: (expense: Expense) => void;
}

export default function ExpenseItem({ expense, onDelete, onEdit }: ExpenseItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedExpense, setEditedExpense] = useState(expense);

  const handleSave = () => {
    if (!editedExpense.description.trim() || editedExpense.amount <= 0) {
      alert('Please fill in all fields with valid values');
      return;
    }
    onEdit(editedExpense);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedExpense(expense);
    setIsEditing(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (isEditing) {
    return (
      <div className="border border-blue-300 rounded-lg p-4 bg-blue-50">
        <div className="space-y-3">
          <input
            type="text"
            value={editedExpense.description}
            onChange={(e) => setEditedExpense({ ...editedExpense, description: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <div className="grid grid-cols-3 gap-3">
            <input
              type="number"
              value={editedExpense.amount}
              onChange={(e) => setEditedExpense({ ...editedExpense, amount: parseFloat(e.target.value) })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              step="0.01"
              min="0"
            />
            <select
              value={editedExpense.category}
              onChange={(e) => setEditedExpense({ ...editedExpense, category: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <input
              type="date"
              value={editedExpense.date}
              onChange={(e) => setEditedExpense({ ...editedExpense, date: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 rounded-lg transition"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <h3 className="font-semibold text-gray-800">{expense.description}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${CATEGORY_COLORS[expense.category as keyof typeof CATEGORY_COLORS]}`}>
            {expense.category}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">{formatDate(expense.date)}</p>
      </div>

      <div className="flex items-center gap-4 ml-4">
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">₹{expense.amount.toFixed(2)}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2 px-3 rounded-lg transition text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => {
              if (confirm('Are you sure you want to delete this expense?')) {
                onDelete(expense.id);
              }
            }}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-3 rounded-lg transition text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
