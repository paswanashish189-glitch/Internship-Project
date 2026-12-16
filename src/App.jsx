
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "./Pages/signup";
import Signin from "./Pages/signin";
import Landing from "./Pages/Landing";
import Dashboard from "./Pages/Dashboard";
import ProfileSettings from "./Pages/profilesetting";
import Security from "./Pages/security";
import Notifications from "./Pages/notifications";
import HelpSupport from "./Pages/helpsupport";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/signin" element={<Signin />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/profilesetting" element={<ProfileSettings />} />

        <Route path="/security" element={<Security />} />

        <Route path="/notifications" element={<Notifications />} />
        <Route path="/helpsupport" element={<HelpSupport />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
