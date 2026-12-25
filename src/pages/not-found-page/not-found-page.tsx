import { Link } from 'react-router-dom';
import { Logo } from '../../components/logo/logo';

function NotFoundPage(): JSX.Element {
  return (
    <div className="page page--gray page--login">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Logo />
            </div>
          </div>
        </div>
      </header>

      <main className="page__main">
        <div className="container" style={{ textAlign: 'left', paddingTop: '250px' }}>
          <h1 className="login__title">404 Not Found</h1>
          <p style={{ fontSize: '20px', marginBottom: '30px' }}>
            Страница не найдена
          </p>
          <Link
            to="/"
            className="login__submit form__submit button"
            style={{ display: 'inline-block', width: 'auto', padding: '16px 30px' }}
          >
            Вернуться на главную
          </Link>
        </div>
      </main>
    </div>
  );
}

export default NotFoundPage;
