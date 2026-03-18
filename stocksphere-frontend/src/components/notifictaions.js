import React, { useState, useEffect } from "react";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

 
  const fetchNotifications = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/notifications"); // adjust your API if needed
      const data = await res.json();
      setNotifications(data);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000); // refresh every 30s
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Notifications</h2>

      {notifications.length === 0 ? (
        <p>No notifications</p>
      ) : (
        <ul>
          {notifications.map((n, index) => (
            <li key={index}>
              <strong>{n.type}</strong>: {n.message} <em>({new Date(n.date).toLocaleString()})</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Notifications;