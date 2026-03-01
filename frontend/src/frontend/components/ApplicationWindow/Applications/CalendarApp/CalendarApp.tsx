import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

import {
  useCreateEventQuery,
  useListEventQuery,
  useDeleteEventQuery,
} from "../../../../../api/hooks/calendarRequests";

interface CalendarEvent {
  id: number;
  name: string;
  description: string;
  date: string;
  start_time: string;
  end_time: string;
}

export function CalendarApp() {
  const [showModal, setShowModal] = useState(false);

  const [currentId, setCurrentId] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const [eventName, setEventName] = useState("");
  const [eventDescription, setEventDescription] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  // LOAD EVENTS
  const { data: listEventsData, refetch: refetchEvents } = useListEventQuery(null);

  // FIX: backend returns raw array → normalize
  const events: CalendarEvent[] = Array.isArray(listEventsData)
    ? listEventsData
    : listEventsData?.eventList ?? [];

  // CREATE / UPDATE EVENT
  const {
    refetch: saveEvent,
    isFetching: isSavingEvent,
  } = useCreateEventQuery({
    name: eventName,
    description: eventDescription,
    date: selectedDate?.toISOString().split("T")[0] ?? "",
    start_time: startTime,
    end_time: endTime,
  });

  // DELETE EVENT — correct pattern
  const {
    refetch: runDelete,
  } = useDeleteEventQuery({
    id: currentId ?? -1,   // must always be a number
  });

  const handleDelete = async (id: number) => {
    setCurrentId(id);
    await runDelete();       // delete with correct UUID
    await refetchEvents();   // refresh list
  };


  // NEW EVENT
  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
    setCurrentId(null);
    setEventName("");
    setEventDescription("");
    setStartTime("");
    setEndTime("");
    setShowModal(true);
  };

  // EDIT EVENT
  const handleEventClick = (ev: CalendarEvent) => {
    setCurrentId(ev.id);
    setSelectedDate(new Date(ev.date));
    setEventName(ev.name);
    setEventDescription(ev.description);
    setStartTime(ev.start_time);
    setEndTime(ev.end_time);
    setShowModal(true);
  };

  const handleSave = async () => {
    await saveEvent();
    await refetchEvents();
    setShowModal(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <Calendar
        onClickDay={handleDayClick}
        tileContent={({ date }) => {
          const iso = date.toISOString().split("T")[0];
          const hasEvent = events.some((ev) => ev.date === iso);

          return hasEvent ? (
            <div style={{ textAlign: "center", marginTop: 2 }}>
              <span style={{ color: "red", fontSize: 12 }}>•</span>
            </div>
          ) : null;
        }}
      />

      {/* MODAL */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
          }}
        >
          <div
            style={{
              background: "white",
              padding: 20,
              width: 400,
              borderRadius: 8,
              display: "flex",
              flexDirection: "column",
              gap: 15,
            }}
          >
            <h3>
              {currentId ? "Edit Event" : "New Event"} —{" "}
              {selectedDate?.toLocaleDateString()}
            </h3>

            <input
              placeholder="Event name"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
            />

            <textarea
              placeholder="Description"
              value={eventDescription}
              onChange={(e) => setEventDescription(e.target.value)}
            />

            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />

            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button onClick={() => setShowModal(false)}>Cancel</button>
              <button onClick={handleSave} disabled={isSavingEvent}>
                {isSavingEvent ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EVENT LIST */}
      <div style={{ marginTop: 20 }}>
        <h3>Events</h3>

        {events.length > 0 ? (
          events.map((ev) => (
            <div
              key={ev.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: "1px solid #ccc",
                borderRadius: 4,
                padding: "8px 12px",
                marginBottom: 6,
                background: "white",
              }}
            >
              <button
                onClick={() => handleEventClick(ev)}
                style={{
                  flexGrow: 1,
                  textAlign: "left",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                <strong>{ev.date}</strong> — {ev.name} ({ev.start_time}–{ev.end_time})
              </button>

              <button
                onClick={() => handleDelete(ev.id)}
                style={{
                  marginLeft: 10,
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: 4,
                  padding: "4px 8px",
                  cursor: "pointer",
                }}
              >
                X
              </button>
            </div>
          ))
        ) : (
          <div>No events yet</div>
        )}
      </div>
    </div>
  );
}
