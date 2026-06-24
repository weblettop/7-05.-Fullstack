import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  Heart,
  Pencil,
  Trash2,
  CheckCircle2,
  Circle,
} from 'lucide-react';
import { deletePhone } from '../features/phones/thunks';
import './PhoneCard.scss';

function PhoneCard({ phone, preorderCount, onEdit }) {
  const dispatch = useDispatch();

  return (
    <article className="phone-card">
      <div className="phone-card__image">
        <Link
          to={`/phones/${phone.id}`}
          className="phone-card__like"
          title="Передзамовлення"
        >
          <Heart size={14} fill="currentColor" strokeWidth={0} />
          <span>{preorderCount}</span>
        </Link>

        <Smartphone className="phone-card__icon" size={120} strokeWidth={1} />
      </div>

      <div className="phone-card__body">
        <p className="phone-card__name">
          {phone.brand} {phone.model}
        </p>

        <p className="phone-card__spec">
          <span className="phone-card__spec-label">Рік:</span>{' '}
          {phone.manufactureYear}
        </p>

        <p className="phone-card__spec">
          <span className="phone-card__spec-label">RAM:</span>{' '}
          {phone.ramSize} ГБ
        </p>

        <p className="phone-card__spec">
          <span className="phone-card__spec-label">Screen diagonal:</span>{' '}
          {phone.screenSize}
        </p>

        <p className="phone-card__spec">
          <span className="phone-card__spec-label">Processor:</span>{' '}
          {phone.processor}
        </p>

        <p className="phone-card__spec">
          <span className="phone-card__spec-label">Color:</span>{' '}
          <span style={{ textTransform: 'capitalize' }}>{phone.color}</span>
        </p>

        <div className="phone-card__nfc">
          {phone.hasNfc ? (
            <CheckCircle2
              className="phone-card__nfc-icon phone-card__nfc-icon--on"
              size={18}
              strokeWidth={2}
            />
          ) : (
            <Circle
              className="phone-card__nfc-icon"
              size={18}
              strokeWidth={1.5}
            />
          )}
          <span>NFC</span>
        </div>
      </div>

      <div className="phone-card__actions">
        <Link
          to={`/phones/${phone.id}`}
          className="phone-card__btn phone-card__btn--details"
        >
          Деталі
        </Link>
        <button
          className="phone-card__btn phone-card__btn--edit"
          onClick={() => onEdit(phone)}
          aria-label="Редагувати"
        >
          <Pencil size={14} />
        </button>
        <button
          className="phone-card__btn phone-card__btn--delete"
          onClick={() => dispatch(deletePhone(phone.id))}
          aria-label="Видалити"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </article>
  );
}

export default PhoneCard;
