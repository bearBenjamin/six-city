import { Link } from 'react-router-dom';

type LogoType = 'header' | 'footer';

type LogoProps = {
  type?: LogoType;
};

const LOGO_SIZES: Record<LogoType, { width: number; height: number }> = {
  header: { width: 81, height: 41 },
  footer: { width: 64, height: 33 },
};

function Logo({type = 'header'}: LogoProps): JSX.Element {
  const { width, height } = LOGO_SIZES[type];
  return (
    <Link className="header__logo-link" to='/'>
      <img
        className="header__logo"
        src="img/logo.svg"
        alt="6 cities logo"
        width={width}
        height={height}
      />
    </Link>
  );
}

export default Logo;
