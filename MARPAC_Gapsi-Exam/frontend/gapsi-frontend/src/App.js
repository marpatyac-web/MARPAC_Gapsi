import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import Header from './components/Header';
import Welcome from './components/Welcome';
import ProviderList from './components/ProviderList';

function App() {
  return (
    <Router>
      
      <div className="container mt-4">
        <Switch>
          <Route path="/welcome" component={Welcome} />
          <Route path="/providers" component={ProviderList} />
          <Redirect to="/welcome" />
        </Switch>
      </div>
    </Router>
  );
}

export default App;
