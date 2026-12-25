import { MouseEvent } from 'react';
import { City } from '../../types/types';
import { changeCity } from '../../store/actions';
import { useAppDispatch } from '../../hooks/index';

type CityProps = {
  city: City;
  isActive: boolean;
}

export function CityItem({city, isActive}: CityProps): JSX.Element {
  const dispatch = useAppDispatch();

  const handleCityItemClick = (evt: MouseEvent<HTMLAnchorElement>) => {
    evt.preventDefault();
    dispatch(changeCity(city));
  };

  return (
    <li className="locations__item">
      <a className={`locations__item-link ${isActive ? 'tabs__item tabs__item--active' : 'tabs__item'}`} href="#" onClick={handleCityItemClick}>
        <span>{city.name}</span>
      </a>
    </li>
  );
}
