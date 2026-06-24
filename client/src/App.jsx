import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Routes, Route } from "react-router-dom";

import PhoneList from "./components/PhoneList";
import PhoneForm from "./components/PhoneForm";
import PhoneDetailPage from "./page/PhoneDetailPage";

import { fetchPhones, fetchExtendedPreorders } from "./features/phones/thunks";
import "./App.scss";

function App() {
  const dispatch = useDispatch();
  const [formOpen, setFormOpen] = useState(false);
  const [editingPhone, setEditingPhone] = useState(null);

  useEffect(() => {
    dispatch(fetchPhones());
    dispatch(fetchExtendedPreorders());
  }, [dispatch]);

  const handleEdit = (phone) => setEditingPhone(phone);

  const handleClose = () => {
    setFormOpen(false);
    setEditingPhone(null);
    dispatch(fetchExtendedPreorders());
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="store">
            <div className="store-header">
              <h1 className="store-title">Phone Store</h1>
              <button
                className="btn btn--primary"
                onClick={() => setFormOpen(true)}
              >
                + Додати телефон
              </button>
            </div>
            <PhoneList onEdit={handleEdit} />
            {(formOpen || editingPhone) && (
              <PhoneForm phone={editingPhone} onClose={handleClose} />
            )}
          </div>
        }
      />
      <Route path="/phones/:id" element={<PhoneDetailPage />} />
    </Routes>
  );
}

export default App;
