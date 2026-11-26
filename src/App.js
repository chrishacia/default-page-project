// @flow

import * as React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import WelcomePage from './components/WelcomePage.react';

export function App(): React.MixedElement {
  return (
    <>
      <Router>
        <Routes>
          <Route exact path="/" element={<WelcomePage />} />
        </Routes>
      </Router>
    </>
  );
}
