import React, { useState, useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

export const AddTransaction = () => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [transactionType, setTransactionType] = useState('expense'); // Default to 'expense'

  const { addTransaction } = useContext(GlobalContext);

  const onSubmit = e => {
    e.preventDefault();

    // Force amount to be positive first, then apply sign based on type
    const finalAmount = transactionType === 'expense' 
      ? -Math.abs(Number(amount)) 
      : Math.abs(Number(amount));

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      text,
      amount: finalAmount
    }

    addTransaction(newTransaction);
    
    // Reset form
    setText('');
    setAmount('');
  }

  return (
    <>
      <h3>Add New Transaction</h3>
      
      {/* Toggle Buttons */}
      <div className="toggle-container">
        <button 
          className={`toggle-btn ${transactionType === 'income' ? 'active-income' : ''}`}
          onClick={() => setTransactionType('income')}
          type="button" // Prevent form submission
        >
          Add Balance
        </button>
        <button 
          className={`toggle-btn ${transactionType === 'expense' ? 'active-expense' : ''}`}
          onClick={() => setTransactionType('expense')}
          type="button"
        >
          Add Expense
        </button>
      </div>

      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label htmlFor="text">
            {transactionType === 'income' ? 'Source (e.g., Salary)' : 'Expense Name'}
          </label>
          <input 
            type="text" 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="Enter text..." 
            required
          />
        </div>
        <div className="form-control">
          <label htmlFor="amount">Amount ($)</label>
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            placeholder="0" 
            min="0"
            step="0.01"
            required
          />
        </div>
        
        {/* The submit button color changes based on type */}
        <button 
            className="btn"
            style={{ backgroundColor: transactionType === 'income' ? '#2ecc71' : '#c0392b' }}
        >
            {transactionType === 'income' ? 'Add Deposit' : 'Add Expense'}
        </button>
      </form>
    </>
  )
}