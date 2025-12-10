import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

export const IncomeExpenses = () => {
  const { transactions } = useContext(GlobalContext);
  const amounts = transactions.map(transaction => transaction.amount);

  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);

  const expense = (
    amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1
  ).toFixed(2);

  return (
    <div className="inc-exp-container">
      {/* Income Card */}
      <div>
        <div className="icon-bg income-icon">
             <i className="fas fa-arrow-trend-up"></i>
        </div>
        <div>
            <h4>Incomes</h4>
            <p className="money plus">+${income}</p>
        </div>
      </div>
      
      {/* Expense Card */}
      <div>
        <div className="icon-bg expense-icon">
            <i className="fas fa-arrow-trend-down"></i>
        </div>
        <div>
            <h4>Expenses</h4>
            <p className="money minus">-${expense}</p>
        </div>
      </div>
    </div>
  );
}