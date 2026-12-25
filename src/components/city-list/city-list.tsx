import { City } from '../../types/types';
import { CityItem } from '../city-item/city-item';
import { useAppSelector } from '../../hooks/index';


type CityListProps = {
  cities: City[];
}

export function CityList({cities}: CityListProps) {
  const currentCity = useAppSelector((state) => state.city);

  const listCity = cities.map((city) => (
    <CityItem city={city} isActive={city.name === currentCity.name} key={city.name}></CityItem>
  ));

  return (
    <section className="locations container">
      <ul className="locations__list tabs__list">
        {listCity}
      </ul>
    </section>
  );
}
