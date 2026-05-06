import React from "react";
import "./ConfirmModal.css";

const ConfirmModal = ({ title, message, onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>{title}</h3>
        <p>{message}</p>

        <div className="modal-buttons">
          <button onClick={onConfirm} className="yes">Yes</button>
          <button onClick={onCancel} className="no">Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;