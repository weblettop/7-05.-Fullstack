import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";

import {
  fetchPhoneById,
  fetchPreordersByPhoneId,
  createPreorder,
  updatePreorder,
  deletePreorder,
} from "../features/phones/thunks";
import { clearSelectedPhone } from "../features/phones/slice";
import { selectSelectedPhone, selectPreorders } from "../features/phones/selectors";
import { preorderSchema } from "../validation/preorderSchema";

import "./PhoneDetailPage.scss";


function PreorderForm({ phoneId, editingOrder, onDone }) {
  const dispatch = useDispatch();

  const initial = {
    orderDate: editingOrder
      ? new Date(editingOrder.orderDate).toISOString().slice(0, 10)
      : new Date().toISOString().slice(0, 10),
    status:        editingOrder?.status        ?? "pending",
    quantity:      editingOrder?.quantity      ?? 1,
    customerPhone: editingOrder?.customerPhone ?? "",
  };

  const handleSubmit = (values, { resetForm }) => {
    if (editingOrder) {
      dispatch(updatePreorder({ id: editingOrder.id, body: values }));
    } else {
      dispatch(createPreorder({ ...values, phoneId: Number(phoneId) }));
    }
    resetForm();
    onDone();
  };

  return (
    <Formik
      initialValues={initial}
      validationSchema={preorderSchema}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      <Form className="preorder-form">
        <div className="preorder-form__fields">

          <div className="preorder-form__field">
            <label>Дата</label>
            <Field name="orderDate" type="date" />
            <ErrorMessage name="orderDate" component="p" className="preorder-form__error" />
          </div>

          <div className="preorder-form__field">
            <label>Статус</label>
            <Field name="status" as="select">
              <option value="pending">pending</option>
              <option value="confirmed">confirmed</option>
              <option value="done">done</option>
            </Field>
          </div>

          <div className="preorder-form__field preorder-form__field--sm">
            <label>К-сть</label>
            <Field name="quantity" type="number" min="1" />
            <ErrorMessage name="quantity" component="p" className="preorder-form__error" />
          </div>

          <div className="preorder-form__field">
            <label>Телефон клієнта</label>
            <Field name="customerPhone" placeholder="+380..." />
            <ErrorMessage name="customerPhone" component="p" className="preorder-form__error" />
          </div>

          <div className="preorder-form__btns">
            <button type="submit" className="btn btn--primary btn--sm">
              {editingOrder ? "Зберегти" : "Додати"}
            </button>
            {editingOrder && (
              <button type="button" className="btn btn--secondary btn--sm" onClick={onDone}>
                Скасувати
              </button>
            )}
          </div>

        </div>
      </Form>
    </Formik>
  );
}


function PhoneDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const phone    = useSelector(selectSelectedPhone);
  const preorders = useSelector(selectPreorders);

  const [editingOrder, setEditingOrder] = useState(null);
  const [showForm, setShowForm]         = useState(false);

  useEffect(() => {
    dispatch(fetchPhoneById(id));
    dispatch(fetchPreordersByPhoneId(id));
    return () => dispatch(clearSelectedPhone());
  }, [dispatch, id]);

  if (!phone) return <p className="detail__loading">Завантаження...</p>;

  const handleEdit = (order) => {
    setEditingOrder(order);
    setShowForm(true);
  };

  const handleFormDone = () => {
    setEditingOrder(null);
    setShowForm(false);
  };

  const toggleForm = () => {
    setEditingOrder(null);
    setShowForm((v) => !v);
  };

  return (
    <div className="detail">

      <Link to="/" className="detail__back">← Назад до списку</Link>


      <section className="detail__card">
        <h2 className="detail__name">{phone.brand} {phone.model}</h2>
        <dl className="detail__specs">
          <div className="detail__spec"><dt>Рік</dt><dd>{phone.manufactureYear}</dd></div>
          <div className="detail__spec"><dt>RAM</dt><dd>{phone.ramSize} ГБ</dd></div>
          <div className="detail__spec"><dt>Екран</dt><dd>{phone.screenSize}"</dd></div>
          <div className="detail__spec"><dt>Процесор</dt><dd>{phone.processor}</dd></div>
          <div className="detail__spec"><dt>Колір</dt><dd style={{ textTransform: "capitalize" }}>{phone.color}</dd></div>
          <div className="detail__spec"><dt>NFC</dt><dd>{phone.hasNfc ? "✓" : "—"}</dd></div>
        </dl>
      </section>

      <section className="detail__preorders">

        <div className="detail__preorders-head">
          <h3>Передзамовлення ({preorders.length})</h3>
          <button className="btn btn--primary btn--sm" onClick={toggleForm}>
            {showForm && !editingOrder ? "Сховати" : "+ Додати"}
          </button>
        </div>

        {showForm && (
          <div className="detail__form-wrap">
            <PreorderForm phoneId={id} editingOrder={editingOrder} onDone={handleFormDone} />
          </div>
        )}

        {preorders.length === 0 ? (
          <p className="detail__empty">Немає передзамовлень</p>
        ) : (
          <div className="detail__table-wrap">
            <table className="detail__table">
              <thead>
                <tr>
                  <th>Дата</th>
                  <th>Статус</th>
                  <th>К-сть</th>
                  <th>Телефон</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {preorders.map((order) => (
                  <tr key={order.id}>
                    <td>{new Date(order.orderDate).toLocaleDateString("uk-UA")}</td>
                    <td>
                      <span className={`status status--${order.status}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>{order.quantity}</td>
                    <td>{order.customerPhone}</td>
                    <td>
                      <div className="detail__row-actions">
                        <button
                          className="icon-btn icon-btn--edit"
                          onClick={() => handleEdit(order)}
                        >✎</button>
                        <button
                          className="icon-btn icon-btn--delete"
                          onClick={() => dispatch(deletePreorder(order.id))}
                        >✕</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </section>
    </div>
  );
}

export default PhoneDetailPage;
