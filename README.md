# Expense Tracker - React Application

A modern, feature-rich expense tracking application built with React and TypeScript. This application demonstrates best practices in React development including state management, component composition, and local storage persistence.

## 🚀 Features

### Core Functionality
- **Add Expenses**: Record new expenses with description, amount, category, and date
- **View Expenses**: Display all expenses in an organized list format
- **Edit Expenses**: Modify existing expenses inline with a smooth editing interface
- **Delete Expenses**: Remove expenses with confirmation dialogs
- **Persistent Storage**: All expenses are automatically saved to browser's localStorage

### Filtering & Search
- **Category Filter**: Filter expenses by category (Food, Transportation, Entertainment, Utilities, Health, Other)
- **Text Search**: Search expenses by description
- **Date Range Filter**: Filter expenses within a specific date range
- **Clear Filters**: Quick button to reset all filters at once

### Statistics & Analytics
- **Total Expenses**: Shows the sum of filtered expenses
- **Key Metrics**: Display count, average expense, and highest expense
- **Category Breakdown**: Visual breakdown of expenses by category with percentages
- **Progress Bars**: Visual representation of category distribution

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: React Hooks (useState, useEffect, useMemo)
- **Storage**: Browser LocalStorage API

## 📁 Project Structure

```
expense-tracker/
├── src/
│   ├── components/
│   │   ├── ExpenseForm.tsx         # Form to add new expenses
│   │   ├── ExpenseList.tsx         # Display list of expenses
│   │   ├── ExpenseItem.tsx         # Individual expense with edit/delete
│   │   ├── ExpenseFilter.tsx       # Filter and search controls
│   │   └── ExpenseStats.tsx        # Statistics and analytics panel
│   ├── App.tsx                    # Main application component
│   ├── types.ts                   # TypeScript type definitions
│   └── main.tsx                   # React entry point
├── index.html                     # HTML template
├── package.json                   # Project dependencies
├── tsconfig.json                  # TypeScript configuration
└── vite.config.ts                 # Vite configuration
```

## 🎯 Key Components Explained

### **App.tsx** (Main Component)
- Manages global state for all expenses
- Handles add, edit, and delete operations
- Implements filtering logic
- Persists data to localStorage
- Renders the main layout with all child components

### **ExpenseForm.tsx**
- Controlled form component
- Validates input before submission
- Resets form after successful submission
- Uses all available categories

### **ExpenseFilter.tsx**
- Search by description
- Category selection with button group
- Date range picker
- Clear all filters button

### **ExpenseItem.tsx**
- Individual expense display
- Inline editing mode
- Delete with confirmation
- Formatted date display
- Color-coded categories

### **ExpenseStats.tsx**
- Calculates and displays statistics
- Category-wise breakdown with progress bars
- Visual representation of expense distribution
- Handles empty states gracefully

### **types.ts**
- Defines Expense interface
- Category type definitions
- Category colors mapping
- Categorical constants

## 💻 How to Run

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
The application will open automatically at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## ✨ Key Features for Recruiters

### Code Quality
- ✅ **TypeScript**: Full type safety and better IDE support
- ✅ **Component Composition**: Modular, reusable components
- ✅ **Clean Architecture**: Separation of concerns with types, components, and app logic
- ✅ **React Best Practices**: Proper use of hooks and state management
- ✅ **Error Handling**: Input validation and user confirmations

### User Experience
- ✅ **Responsive Design**: Works on desktop and mobile devices
- ✅ **Smooth Animations**: Hover effects and transitions
- ✅ **Intuitive UI**: Clear visual hierarchy and color coding
- ✅ **Data Persistence**: Never lose data with automatic localStorage sync
- ✅ **Real-time Updates**: Instant filtering and calculations

### Performance
- ✅ **useMemo Hook**: Optimized calculations for statistics
- ✅ **Filtered Rendering**: Only renders visible expenses
- ✅ **Efficient State Updates**: Immutable state modifications

## 📊 Example Data Flow

1. User fills expense form → Component state updates
2. User clicks "Add Expense" → App state updates with new expense
3. useEffect hook triggers → Data saved to localStorage
4. Filtered expenses computed → Components re-render
5. Statistics automatically recalculate

## 🎨 Styling Approach

Uses **Tailwind CSS** for rapid UI development:
- Gradient backgrounds
- Shadow effects
- Responsive grid layouts
- Button hover states
- Color-coded category badges
- Progress bar visualization

## 🔒 Data Storage

All expenses are stored in the browser's `localStorage` with key `'expenses'`. The data persists across browser sessions and is loaded on app startup.

## 🚀 Future Enhancement Ideas

- Export expenses as CSV/PDF
- Multi-user support with cloud sync
- Budget limits and alerts
- Recurring expenses
- Data visualization charts (pie charts, line graphs)
- Dark mode toggle
- Mobile app version
- Expense categories customization

## 💡 Why This Project Demonstrates Good Development Practices

1. **Scalability**: Components can be easily extended with new features
2. **Maintainability**: Clear naming and structure makes code easy to understand
3. **Testability**: Components are isolated and can be unit tested
4. **Performance**: Efficient re-rendering with proper optimization
5. **User-Centric**: Focuses on ease of use and accessibility

---

**Created for demonstrating React proficiency and clean software architecture.**
