import Logo from '../../components/logo/logo';
import { type Offer } from '../../types/types';
import Card from '../../components/card/card';

type FavoritePageProps = {
  offers: Offer[];
};

function FavoritesPage({ offers }: FavoritePageProps) {
  const getOfferByCiti = offers.reduce<Record<string, Offer[]>>(
    (acc, offer) => {
      if (!offer.isFavorite) {
        return acc;
      }

      const city = offer.city.name;

      if (!acc[city]) {
        acc[city] = [];
      }

      acc[city].push(offer);

      return acc;
    },
    {},
  );

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Logo />
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <a
                    className="header__nav-link header__nav-link--profile"
                    href="#"
                  >
                    <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                    <span className="header__user-name user__name">
                      Oliver.conner@gmail.com
                    </span>
                  </a>
                </li>
                <li className="header__nav-item">
                  <a className="header__nav-link" href="#">
                    <span className="header__signout">Sign out</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className="page__main page__main--favorites">
        <div className="page__favorites-container container">
          <section className="favorites">
            <h1 className="favorites__title">Saved listing</h1>
            <ul className="favorites__list">
              {Object.entries(getOfferByCiti).map(([citi, citiOffers]) => (
                <li key={citi} className="favorites__locations-items">
                  <div className="favorites__locations locations locations--current">
                    <div className="locations__item">
                      <a className="locations__item-link" href="#">
                        <span>{citi}</span>
                      </a>
                    </div>
                  </div>
                  <div className="favorites__places">
                    {citiOffers.map((offer) => (
                      <Card key={offer.id} offer={offer} cardType="favorites" />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <footer className="footer container">
        <Logo type="footer" />
      </footer>
    </div>
  );
}

export default FavoritesPage;
