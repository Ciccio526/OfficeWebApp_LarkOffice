import { useState } from "react";
import { ApplicationWindow } from "../components/ApplicationWindow/ApplicationWindow";
import { IconGrid } from "../components/IconGrid/IconGrid";
import { Box, Grid } from "@mui/material";
import { ToDoListApp } from "../components/ApplicationWindow/Applications/ToDoListApp/ToDoList";
import { CalendarApp } from "../components/ApplicationWindow/Applications/CalendarApp/CalendarApp";
import { ContactApp } from "../components/ApplicationWindow/Applications/ContactsApp/ContactsApp";
import TimeBox from "../components/TimeBox/TimeBox";

export function SimplePage() {
  const [currentApp, setCurrentApp] = useState<React.ReactNode | null>(null);

  return (
    <>
      <Grid container sx={{ height: "100vh" }}>

        {/* LEFT SIDE */}
        <Grid
          size={4}
          sx={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <IconGrid
            onOpenTodo={() => setCurrentApp(<ToDoListApp />)}
            onOpenCalendar={() => setCurrentApp(<CalendarApp />)}
            onOpenContacts={() => setCurrentApp(<ContactApp />)}
          />
        </Grid>

        {/* RIGHT SIDE: Application Window */}
        <Grid
          size={8}
          sx={{
            display: "flex",
            height: "100%",       // full column height
          }}
        >
          {/* Wrap in Box to stretch ApplicationWindow */}
          <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <ApplicationWindow
              component={currentApp}
              onClose={() => setCurrentApp(null)}
            />
          </Box>
        </Grid>

      </Grid>

      <TimeBox />
    </>

  );
}
