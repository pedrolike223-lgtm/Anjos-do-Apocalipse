import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../Pages/Home";
import Guild from "../Pages/Guild";
import Quests from "../Pages/Quests";
import EventosPage from "../Pages/EventosPage";

function AppRouter() {

  return (

    <BrowserRouter>

      <Routes>
      <Route
        path="/eventos"
        element={<EventosPage />}
/>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/guilda"
          element={<Guild />}
        />

        <Route
          path="/Quests"
          element={<Quests />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default AppRouter;