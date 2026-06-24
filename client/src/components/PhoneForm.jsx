import cn from "classnames";
import { useDispatch } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { X } from "lucide-react";
import { createPhone, updatePhone } from "../features/phones/thunks";
import { createPhoneSchema } from "../validation/phoneSchema";
import {
  PHONE_BRANDS,
  MANUFACTURE_YEARS,
  RAM_OPTIONS,
  SCREEN_SIZES,
  PHONE_COLORS,
} from "../constants/phones";
import "./PhoneForm.scss";

function PhoneForm({ phone, onClose }) {
  const dispatch = useDispatch();
  const isEdit = Boolean(phone);

  const initialValues = {
    brand:           phone?.brand           ?? "",
    model:           phone?.model           ?? "",
    manufactureYear: phone?.manufactureYear ?? new Date().getFullYear(),
    ramSize:         phone?.ramSize         ?? 4,
    processor:       phone?.processor       ?? "",
    screenSize:      phone?.screenSize      ?? 6.1,
    hasNfc:          phone?.hasNfc          ?? false,
    color:           phone?.color           ?? "black",
  };

  const handleSubmit = (values, { resetForm }) => {
    const body = {
      ...values,
      manufactureYear: Number(values.manufactureYear),
      ramSize:         Number(values.ramSize),
      screenSize:      Number(values.screenSize),
    };
    if (isEdit) {
      dispatch(updatePhone({ id: phone.id, body }));
    } else {
      dispatch(createPhone(body));
    }
    resetForm();
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal">

        <div className="modal__header">
          <h2 className="modal__title">
            {isEdit ? "Редагувати телефон" : "Додати телефон"}
          </h2>
          <button className="modal__close" onClick={onClose} aria-label="Закрити">
            <X size={18} />
          </button>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={createPhoneSchema}
          onSubmit={handleSubmit}
        >
          <Form className="phone-form">

            <div className="phone-form__row">
              <div className="phone-form__field">
                <label htmlFor="brand">Бренд</label>
                <Field id="brand" name="brand" as="select">
                  <option value="">— оберіть —</option>
                  {PHONE_BRANDS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </Field>
                <ErrorMessage name="brand" component="p" className="phone-form__error" />
              </div>
              <div className="phone-form__field">
                <label htmlFor="model">Модель</label>
                <Field id="model" name="model" placeholder="напр. iPhone 15" />
                <ErrorMessage name="model" component="p" className="phone-form__error" />
              </div>
            </div>

            <div className="phone-form__row">
              <div className="phone-form__field">
                <label htmlFor="manufactureYear">Рік</label>
                <Field id="manufactureYear" name="manufactureYear" as="select">
                  {MANUFACTURE_YEARS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </Field>
                <ErrorMessage name="manufactureYear" component="p" className="phone-form__error" />
              </div>
              <div className="phone-form__field">
                <label htmlFor="ramSize">RAM (ГБ)</label>
                <Field id="ramSize" name="ramSize" as="select">
                  {RAM_OPTIONS.map((r) => (
                    <option key={r} value={r}>{r} ГБ</option>
                  ))}
                </Field>
                <ErrorMessage name="ramSize" component="p" className="phone-form__error" />
              </div>
            </div>

            <div className="phone-form__field">
              <label htmlFor="processor">Процесор</label>
              <Field id="processor" name="processor" placeholder="напр. Apple A17 Pro" />
              <ErrorMessage name="processor" component="p" className="phone-form__error" />
            </div>

            <div className="phone-form__row">
              <div className="phone-form__field">
                <label htmlFor="screenSize">Діагональ (дюйми)</label>
                <Field id="screenSize" name="screenSize" as="select">
                  {SCREEN_SIZES.map((s) => (
                    <option key={s} value={s}>{s}"</option>
                  ))}
                </Field>
                <ErrorMessage name="screenSize" component="p" className="phone-form__error" />
              </div>
              <div className="phone-form__field">
                <label htmlFor="color">Колір</label>
                <Field id="color" name="color" as="select">
                  {PHONE_COLORS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </Field>
                <ErrorMessage name="color" component="p" className="phone-form__error" />
              </div>
            </div>

            <div className="phone-form__field phone-form__field--check">
              <label>
                <Field name="hasNfc" type="checkbox" />
                <span>NFC</span>
              </label>
            </div>

            <div className="phone-form__actions">
              <button type="button" className={cn('btn', 'btn--secondary')} onClick={onClose}>
                Скасувати
              </button>
              <button type="submit" className={cn('btn', 'btn--primary')}>
                {isEdit ? "Зберегти" : "Додати"}
              </button>
            </div>

          </Form>
        </Formik>

      </div>
    </div>
  );
}

export default PhoneForm;
