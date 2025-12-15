import React, { useState, useContext } from 'react';
import { BankContext } from '../context/BankContext';

const DepositWithdraw = () => {
  const { balance, addTransaction } = useContext(BankContext);
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('deposit');

  const handleChange = (e) => {
    let val = parseFloat(e.target.value);
    if (val < 0) val = 0;
    if (val > 100000) val = 100000;
    setAmount(val);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || amount <= 0) return alert('กรุณาระบุจำนวนเงิน');
    
    if (type === 'withdraw' && amount > balance) {
      return alert('ยอดเงินคงเหลือไม่เพียงพอ');
    }

    addTransaction(type, amount);
    setAmount('');
    alert('ทำรายการสำเร็จ');
  };

  return (
    <div className="container py-4">
      <h2>ทำธุรกรรมการเงิน</h2>
      <div className="card text-center my-4 bg-light shadow-sm">
        <div className="card-body">
          <h5 className="card-title text-secondary">ยอดเงินคงเหลือ</h5>
          <h1 className="card-text text-success fw-bold">{balance.toLocaleString()} ฿</h1>
        </div>
      </div>

      <div className="card p-4 shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">เลือกรายการ</label>
            <div className="d-flex gap-2">
              <input 
                type="radio" className="btn-check" name="type" id="deposit" 
                checked={type === 'deposit'} onChange={() => setType('deposit')} 
              />
              <label className="btn btn-outline-success flex-fill" htmlFor="deposit">ฝากเงิน</label>

              <input 
                type="radio" className="btn-check" name="type" id="withdraw" 
                checked={type === 'withdraw'} onChange={() => setType('withdraw')} 
              />
              <label className="btn btn-outline-danger flex-fill" htmlFor="withdraw">ถอนเงิน</label>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">จำนวนเงิน (ไม่เกิน 100,000)</label>
            <input 
              type="number" 
              className="form-control" 
              value={amount} 
              onChange={handleChange}
              placeholder="ระบุตัวเลข"
              max="100000"
              min="0"
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2">ยืนยันทำรายการ</button>
        </form>
      </div>
    </div>
  );
};

export default DepositWithdraw;