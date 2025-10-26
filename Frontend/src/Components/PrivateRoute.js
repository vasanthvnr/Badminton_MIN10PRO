import React from 'react';
import { Navigate} from 'react-router-dom';

function PrivateRoute({ element }) {
   if (localStorage.getItem('login') === 'true') {
      return element
    } else {
      return <Navigate to="/login" />;
    }
}

export default PrivateRoute;
