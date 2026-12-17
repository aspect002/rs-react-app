import { Link } from 'react-router';

export const NotFoundPage = () => {
  return (
    <>
      <h1>404 - Page Not Found</h1>
      <Link to="/characters?page=1">Back to Catalog</Link>
    </>
  );
};
