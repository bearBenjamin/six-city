import MainPage from '../../pages/main/main-page';
import LoginPage from '../../pages/login/login-page';
import FavoritesPage from '../../pages/favorites/favorites-page';
import OfferPage from '../../pages/offer/offer-page';
import NotFoundPage from '../../pages/not-found-page/not-found-page';
import PrivateRoute from '../../pages/private-route/private-route';
import { AppRoute, AuthorizationStatus } from '../../const';
import { Review } from '../../types/types';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

type AppProps = {
  reviews: Review[];
};

function App({reviews }: AppProps): JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={AppRoute.Main} element={<MainPage />} />
        <Route path={AppRoute.Login} element={<LoginPage />} />
        <Route
          path={AppRoute.Favorites}
          element={
            <PrivateRoute autorizationStatus={AuthorizationStatus.Auth}>
              <FavoritesPage />
            </PrivateRoute>
          }
        />
        <Route path={AppRoute.Room} element={<OfferPage reviews={reviews} authorizationStatus={AuthorizationStatus.Auth} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
