import React, { useContext, useState } from 'react';
import { BankContext } from '../context/BankContext';
import { Modal, Button, Form } from 'react-bootstrap';

const TransactionHistory = () => {
  const { transactions, balance, editTransaction, deleteTransaction } = useContext(BankContext);

  // States for Modals
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);
  const [editAmount, setEditAmount] = useState('');

  // --- Handlers ---
  const openEdit = (tx) => {
    setSelectedTx(tx);
    setEditAmount(tx.amount);
    setShowEdit(true);
  };

  const saveEdit = () => {
    editTransaction(selectedTx.id, editAmount);
    setShowEdit(false);
  };

  const openDelete = (tx) => {
    setSelectedTx(tx);
    setShowDelete(true);
  };

  const confirmDelete = () => {
    deleteTransaction(selectedTx.id);
    setShowDelete(false);
  };

  const handleEditInput = (e) => {
    let val = parseFloat(e.target.value);
    if (val < 0) val = 0;
    if (val > 100000) val = 100000;
    setEditAmount(val);
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>ประวัติการทำรายการ</h2>
        <span className="badge bg-secondary fs-6">คงเหลือ: {balance.toLocaleString()}</span>
      </div>

      <div className="table-responsive bg-white shadow-sm rounded">
        <table className="table table-hover mb-0">
          <thead className="table-dark">
            <tr>
              <th>วัน/เวลา</th>
              <th>ประเภท</th>
              <th>จำนวนเงิน</th>
              <th className="text-center">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx.id}>
                <td>{tx.date}</td>
                <td>
                  <span className={`badge ${tx.type === 'deposit' ? 'bg-success' : 'bg-danger'}`}>
                    {tx.type === 'deposit' ? 'ฝาก' : 'ถอน'}
                  </span>
                </td>
                <td>{tx.amount.toLocaleString()}</td>
                <td className="text-center">
                  <Button variant="warning" size="sm" className="me-2" onClick={() => openEdit(tx)}>แก้ไข</Button>
                  <Button variant="danger" size="sm" onClick={() => openDelete(tx)}>ลบ</Button>
                </td>
              </tr>
            ))}
            {transactions.length === 0 && (
              <tr><td colSpan="4" className="text-center py-4">ไม่พบรายการ</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal แก้ไข */}
      <Modal show={showEdit} onHide={() => setShowEdit(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>แก้ไขรายการ</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>จำนวนเงิน (0 - 100,000)</Form.Label>
            <Form.Control 
              type="number" 
              value={editAmount} 
              onChange={handleEditInput}
              min="0" max="100000"
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEdit(false)}>ยกเลิก</Button>
          <Button variant="primary" onClick={saveEdit}>บันทึก</Button>
        </Modal.Footer>
      </Modal>

      {/* Modal ยืนยันลบ */}
      <Modal show={showDelete} onHide={() => setShowDelete(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>ยืนยันการลบ</Modal.Title>
        </Modal.Header>
        <Modal.Body>คุณต้องการลบรายการนี้ใช่หรือไม่? การกระทำนี้ไม่สามารถย้อนกลับได้</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDelete(false)}>ยกเลิก</Button>
          <Button variant="danger" onClick={confirmDelete}>ยืนยัน</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default TransactionHistory;