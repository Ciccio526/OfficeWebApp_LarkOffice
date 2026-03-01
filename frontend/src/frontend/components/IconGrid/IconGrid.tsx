import { Grid, Stack } from "@mui/material";
import { AppIcon } from "../AppIcon/AppIcon";
import calendarIcon from "../../../../asset/iconCalendar.png";
import toDoIcon from "../../../../asset/iconNotes.png";
import musicIcon from "../../../../asset/iconMusic.png";
import contactsIcon from "../../../../asset/iconContacts.png";
import weatherIcon from "../../../../asset/iconWeather.png";
import styles from "./IconGrid.module.css";

interface IconGridProps {
  onOpenTodo: () => void;
  onOpenCalendar:() => void;
  onOpenContacts: () => void;
}


export function IconGrid({ onOpenTodo, onOpenCalendar, onOpenContacts }: IconGridProps) {
  //react/ts

  return (
    <Grid
      container
      gridColumn={2}
      spacing={0}
      sx={{
        width: "100%",
        height: "100%",
        padding: 2,
      }}
    >
      <Grid size={4}>
        <AppIcon imagePath={calendarIcon} onClick={onOpenCalendar}></AppIcon>
      </Grid>

      <Grid size={4}>
        <AppIcon imagePath={toDoIcon} onClick={onOpenTodo}></AppIcon>
      </Grid>

      <Grid size={4}>
        <AppIcon imagePath={musicIcon}></AppIcon>
      </Grid>

      <Grid size={6}>
        <AppIcon imagePath={contactsIcon} onClick={onOpenContacts}></AppIcon>
      </Grid>

      <Grid size={4}>
        <AppIcon imagePath={weatherIcon}></AppIcon>
      </Grid>
    </Grid>
  );
}