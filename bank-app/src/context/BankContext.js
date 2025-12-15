import React, { createContext, useState, useEffect, useMemo } from 'react';

export const BankContext = createContext();

export const BankProvider = ({ children }) => {
  // เริ่มต้นด้วย Mock Data ถ้าไม่มีใน LocalStorage
  const initialData = [
    { id: 1, type: 'deposit', amount: 5000, date: new Date().toLocaleString() }
  ];

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('bank_transactions');
    return saved ? JSON.parse(saved) : initialData;
  });

  // บันทึกข้อมูลลง LocalStorage ทุกครั้งที่ transactions เปลี่ยนแปลง
  useEffect(() => {
    localStorage.setItem('bank_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // คำนวณยอดเงินคงเหลืออัตโนมัติ (Recalculate Balance)
  const balance = useMemo(() => {
    return transactions.reduce((acc, curr) => {
      return curr.type === 'deposit' ? acc + curr.amount : acc - curr.amount;
    }, 0);
  }, [transactions]);

  const addTransaction = (type, amount) => {
    const newTx = {
      id: Date.now(),
      type,
      amount: parseFloat(amount),
      date: new Date().toLocaleString(),
    };
    setTransactions([newTx, ...transactions]);
  };

  const editTransaction = (id, newAmount) => {
    setTransactions(prev => prev.map(tx => 
      tx.id === id ? { ...tx, amount: parseFloat(newAmount) } : tx
    ));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  };

  return (
    <BankContext.Provider 
      value={{ balance, transactions, addTransaction, editTransaction, deleteTransaction }}
    >
      {children}
    </BankContext.Provider>
  );
};