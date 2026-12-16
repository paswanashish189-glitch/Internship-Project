import React from "react";

import Sidebar from "../Component/sidebar";
import Header from "../Component/header";
import WelcomeCard from "../Component/WelcomeCard";

import "../Theme/Dashboard.css";
import "../Theme/sidebar.css";
import "../Theme/header.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="dashboard-main">

        <Header />

        <div className="dashboard-content">
          <WelcomeCard />
        </div>

      </div>

    </div>
  );
};

export default Dashboard;