import "./App.css";

import React, { Component } from "react";
import Navbar from "./Components/Navbar";
import News from "./Components/News";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

export default class App extends Component {
  api_key = "a78fff766edd4a319588e15834ef42dc";

  render() {
    return (
      <div>
        <Router>
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={<News pageSize={9} category={"general"} />}
            />

            <Route
              path="/general"
              element={<News pageSize={9} category={"general"} />}
            />

            <Route
              path="/business"
              element={<News pageSize={9} category={"business"} />}
            />

            <Route
              path="/entertainment"
              element={<News pageSize={9} category={"entertainment"} />}
            />

            <Route
              path="/health"
              element={<News pageSize={9} category={"health"} />}
            />

            <Route
              path="/science"
              element={<News pageSize={9} category={"science"} />}
            />

            <Route
              path="/sports"
              element={<News pageSize={9} category={"sports"} />}
            />

            <Route
              path="/technology"
              element={<News pageSize={9} category={"technology"} />}
            />
          </Routes>
        </Router>
      </div>
    );
  }
}
