import { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import { appointmentsAPI, type TAppointment } from "../../../features/appointments/appointmentsAPI";
import type { RootState } from "../../../app/store";
import CreatePrescription from "../prescription/CreatePrescription";
import { motion } from "framer-motion";

const DoctorAppointments = () => {
  const [searchAppointmentID, setSearchAppointmentID] = useState("");
  const [searchUserID, setSearchUserID] = useState("");
  const [searchResults, setSearchResults] = useState<TAppointment[] | null>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<TAppointment | null>(null);

  const doctorID = useSelector((state: RootState) => state.user.user?.doctorID);

  const [getAppointmentById] = appointmentsAPI.useLazyGetAppointmentByIdQuery();
  const [getAppointmentsByUserId] = appointmentsAPI.useLazyGetAppointmentsByUserIdQuery();

  const {
    data: appointmentsData,
    isLoading,
    error,
    refetch,
  } = appointmentsAPI.useGetAppointmentsByDoctorIdQuery(doctorID ?? 0, {
    skip: !doctorID,
    refetchOnMountOrArgChange: true,
    pollingInterval: 10000,
  });

  const handleSearch = async () => {
    setSearchResults(null);

    if (searchAppointmentID.trim()) {
      try {
        const result = await getAppointmentById(parseInt(searchAppointmentID)).unwrap();
        if (!result.appointment) {
          toast.error("Appointment not found.");
        } else if (result.appointment.doctorID !== doctorID) {
          toast.error("This appointment is not for you.");
        } else {
          setSearchResults([result.appointment]);
        }
      } catch {
        toast.error("Appointment not found.");
      }
    } else if (searchUserID.trim()) {
      try {
        const result = await getAppointmentsByUserId(parseInt(searchUserID)).unwrap();
        const filtered = result.appointments.filter((appt) => appt.doctorID === doctorID);
        if (!filtered.length) {
          toast.error("No appointments found for this user with you.");
        } else {
          setSearchResults(filtered);
        }
      } catch {
        toast.error("No appointments found for this user.");
      }
    } else {
      toast.info("Enter Appointment ID or User ID to search.");
    }
  };

  const renderStatusBadge = (status: string) => (
    <span className={`rounded-full px-3 py-1 text-sm font-medium 
      ${status === "Confirmed" ? "bg-green-600 text-white" : "bg-yellow-500 text-black"}`}>
      {status}
    </span>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 text-white min-h-screen rounded-xl shadow-lg"
    >
      <CreatePrescription
        refetch={refetch}
        appointmentID={selectedAppointment?.appointmentID}
        doctorID={doctorID ?? 0}
        userID={selectedAppointment?.userID}
      />

      {/* Search Section */}
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-start bg-white/10 border border-gray-600 rounded-xl p-4 backdrop-blur-lg shadow">
        <input
          type="text"
          value={searchAppointmentID}
          onChange={(e) => setSearchAppointmentID(e.target.value)}
          placeholder="Search by Appointment ID"
          className="px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-600 w-60"
        />
        <input
          type="text"
          value={searchUserID}
          onChange={(e) => setSearchUserID(e.target.value)}
          placeholder="Search by User ID"
          className="px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-600 w-60"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-md transition duration-200"
        >
          Search
        </button>
      </div>

      {/* Table Section */}
      {isLoading && <p className="text-gray-300">Loading your Appointments...</p>}
      {error && <p className="text-red-500">Error fetching appointments.</p>}

      {(searchResults || appointmentsData?.appointments?.length) ? (
        <div className="overflow-x-auto rounded-xl shadow-lg backdrop-blur-md bg-white/10 border border-gray-700">
          <table className="min-w-full text-sm text-left text-gray-300">
            <thead className="bg-blue-800 text-white">
              <tr>
                <th className="px-6 py-3">Appointment ID</th>
                <th className="px-6 py-3">User ID</th>
                <th className="px-6 py-3">Doctor ID</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Time Slot</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {(searchResults || appointmentsData?.appointments)?.map((appt) => (
                <tr
                  key={appt.appointmentID}
                  className="hover:bg-blue-900/60 transition-all border-t border-gray-700"
                >
                  <td className="px-6 py-3">{appt.appointmentID}</td>
                  <td className="px-6 py-3">{appt.userID}</td>
                  <td className="px-6 py-3">{appt.doctorID}</td>
                  <td className="px-6 py-3">{appt.appointmentDate}</td>
                  <td className="px-6 py-3">{appt.timeSlot}</td>
                  <td className="px-6 py-3">{appt.totalAmount}</td>
                  <td className="px-6 py-3">{renderStatusBadge(appt.appointmentStatus)}</td>
                  <td className="px-6 py-3">
                    <button
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded-lg text-sm transition"
                      onClick={() => {
                        setSelectedAppointment(appt);
                        (
                          document.getElementById("create_prescription_modal") as HTMLDialogElement
                        )?.showModal();
                      }}
                    >
                      Prescribe
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        !isLoading && <p className="text-gray-400 mt-6">No Appointments Found.</p>
      )}
    </motion.div>
  );
};

export default DoctorAppointments;
