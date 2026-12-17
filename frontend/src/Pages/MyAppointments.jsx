
import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./MyAppointments.css";

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/v1/appointment/myappointments",
          { withCredentials: true }
        );

        setAppointments(data.appointments);
      } catch (error) {
        console.log("Fetch Error:", error.response?.data || error.message);
        toast.error("Unable to fetch appointments!");
      }
    };

    fetchAppointments();
  }, []);

  const cancelAppointment = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    try {
      const { data } = await axios.delete(
        `http://localhost:5000/api/v1/appointment/cancel/${id}`,
        { withCredentials: true }
      );

      toast.success(data.message);

      setAppointments((prevAppointments) =>
        prevAppointments.filter((appointment) => appointment._id !== id)
      );
    } catch (error) {
      console.log(
        "Cancel Error:",
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message || "Unable to cancel appointment!"
      );
    }
  };

  return (
    <section className="my-appointments">
      <h1>My Appointments</h1>
      <p className="subtitle">
        Track your appointment details and status
      </p>

      {appointments.length === 0 ? (
        <p className="no-appointments">No Appointments Found</p>
      ) : (
        <div className="appointment-list">
          {appointments.map((appointment) => (
            <div className="appointment-card" key={appointment._id}>
              <div className="card-header">
                <h2>Appointment Details</h2>

                <span
                  className={`status ${appointment.status?.toLowerCase()}`}
                >
                  {appointment.status}
                </span>
              </div>

              <div className="appointment-info">
                <p>
                  <strong>Doctor:</strong>{" "}
                  {appointment.doctor.firstName}{" "}
                  {appointment.doctor.lastName}
                </p>

                <p>
                  <strong>Department:</strong> {appointment.department}
                </p>

                <p>
                  <strong>Date:</strong> {appointment.appointment_date}
                </p>
              </div>

              <button
                className="cancel-appointment-btn"
                onClick={() => cancelAppointment(appointment._id)}
              >
                Cancel Appointment
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default MyAppointments;
