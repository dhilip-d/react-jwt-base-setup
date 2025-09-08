import React from "react";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import KeyboardShortcuts from "../common/keyMappings";

const MainLayout: React.FC = () => {

  return (
    <Box>
      <KeyboardShortcuts />
      <Header />
      <main>
        <Outlet />
      </main>
    </Box>
  );
};

export default MainLayout;
