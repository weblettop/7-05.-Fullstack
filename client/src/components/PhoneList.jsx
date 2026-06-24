import { useSelector } from "react-redux";
import PhoneCard from "./PhoneCard";
import {
  selectPhones,
  selectLoading,
  selectError,
  selectAllPreorders,
} from "../features/phones/selectors";
import "./PhoneList.scss";

function PhoneList({ onEdit }) {
  const phones = useSelector(selectPhones);
  const isLoading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const allPreorders = useSelector(selectAllPreorders);

  const countByPhone = allPreorders.reduce((acc, o) => {
    acc[o.phoneId] = (acc[o.phoneId] || 0) + 1;
    return acc;
  }, {});

  if (isLoading) return <p className="phone-list__msg">Завантаження...</p>;
  if (error) return <p className="phone-list__msg phone-list__msg--error">Помилка: {error}</p>;
  if (phones.length === 0) return <p className="phone-list__msg">Немає телефонів</p>;

  return (
    <ul className="phone-list">
      {phones.map((phone) => (
        <li key={phone.id}>
          <PhoneCard
            phone={phone}
            preorderCount={countByPhone[phone.id] ?? 0}
            onEdit={onEdit}
          />
        </li>
      ))}
    </ul>
  );
}

export default PhoneList;
