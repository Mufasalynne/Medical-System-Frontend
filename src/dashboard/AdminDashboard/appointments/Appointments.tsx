import { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import UpdateAppointment from "./UpdateAppointment";
import DeleteAppointment from "./DeleteAppointment";
import CreatePayment from "../payments/CreatePayment";
import InitiateMpesaPayment from "../payments/InitiateMpesaPayment";
import { appointmentsAPI, type TAppointment } from "../../../features/appointments/appointmentsAPI";
import { toast } from "sonner";

const Appointments = () => {
  const [selectedAppointment, setSelectedAppointment] = useState<TAppointment | null>(null);
  const [appointmentToDelete, setAppointmentToDelete] = useState<TAppointment | null>(null);
  const [paymentAppointment, setPaymentAppointment] = useState<TAppointment | null>(null);
  const [mpesaPaymentID, setMpesaPaymentID] = useState<number | null>(null);
  const [mpesaAmount, setMpesaAmount] = useState<number | null>(null);

  const [searchAppointmentID, setSearchAppointmentID] = useState("");
  const [searchUserID, setSearchUserID] = useState("");
  const [searchResult, setSearchResult] = useState<TAppointment | null>(null);
  const [searchUserResults, setSearchUserResults] = useState<TAppointment[] | null>(null);

  const [getAppointmentById] = appointmentsAPI.useLazyGetAppointmentByIdQuery();
  const [getAppointmentsByUserId] = appointmentsAPI.useLazyGetAppointmentsByUserIdQuery();

  const {
    data: appointmentsData,
    isLoading: appointmentsLoading,
    error: appointmentsError,
    refetch,
  } = appointmentsAPI.useGetAppointmentsQuery(undefined, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 10000,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  const handleEdit = (appointment: TAppointment) => {
    setSelectedAppointment(appointment);
    (document.getElementById("update_appointment_modal") as HTMLDialogElement)?.showModal();
  };

  const handleMakePayment = (appointment: TAppointment) => {
    setPaymentAppointment(appointment);
    (document.getElementById("create_payment_modal") as HTMLDialogElement)?.showModal();
  };

  const handlePaymentCreated = (paymentID: number, amount: number) => {
    setMpesaPaymentID(paymentID);
    setMpesaAmount(amount);
    (document.getElementById("initiate_mpesa_payment_modal") as HTMLDialogElement)?.showModal();
  };

  const handleSearch = async () => {
    setSearchResult(null);
    setSearchUserResults(null);

    if (searchAppointmentID.trim()) {
      try {
        const result = await getAppointmentById(parseInt(searchAppointmentID)).unwrap();
        if (!result.appointment) {
          toast.error("Appointment not found.");
        } else {
          setSearchResult(result.appointment);
        }
      } catch {
        toast.error("Appointment not found.");
      }
    } else if (searchUserID.trim()) {
      try {
        const result = await getAppointmentsByUserId(parseInt(searchUserID)).unwrap();
        if (!result.appointments || result.appointments.length === 0) {
          toast.error("No appointments found for this user.");
        } else {
          setSearchUserResults(result.appointments);
        }
      } catch {
        toast.error("No appointments found for this user.");
      }
    } else {
      toast.info("Please enter an Appointment ID or User ID to search.");
    }
  };

  const renderStatusBadge = (status: string) => (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
      status === "Confirmed" ? "bg-green-600 text-white" : "bg-yellow-500 text-white"
    }`}>
      {status}
    </span>
  );

  return (
    <div className="p-6 rounded-2xl bg-gray-900/70 backdrop-blur-lg shadow-2xl text-white transition-all duration-300 animate-fade-in">
      <CreatePayment refetch={refetch} appointment={paymentAppointment} onPaymentCreated={handlePaymentCreated} />
      <InitiateMpesaPayment appointment={paymentAppointment} paymentID={mpesaPaymentID} amount={mpesaAmount} refetch={refetch} />
      <UpdateAppointment appointment={selectedAppointment} refetch={refetch} />
      <DeleteAppointment appointment={appointmentToDelete} refetch={refetch} />

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <input
            type="text"
            value={searchAppointmentID}
            onChange={(e) => setSearchAppointmentID(e.target.value)}
            placeholder="Search Appointment ID"
            className="px-4 py-2 rounded-md bg-white text-black shadow-inner outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="text"
            value={searchUserID}
            onChange={(e) => setSearchUserID(e.target.value)}
            placeholder="Search User ID"
            className="px-4 py-2 rounded-md bg-white text-black shadow-inner outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={handleSearch}
            className="bg-gradient-to-r from-indigo-600 to-blue-700 hover:scale-105 transition-transform text-white font-semibold py-2 px-6 rounded-md shadow-lg"
          >
            Search
          </button>
        </div>
      </div>

      {(searchResult || searchUserResults || appointmentsData?.appointments?.length) && (
        <div className="overflow-x-auto rounded-lg shadow-lg backdrop-blur-md bg-white/10">
          <table className="min-w-full text-sm md:text-base text-left text-white">
            <thead>
              <tr className="bg-gradient-to-r from-blue-800 to-indigo-700 text-white">
                <th className="p-3">ID</th>
                <th className="p-3">User</th>
                <th className="p-3">Doctor</th>
                <th className="p-3">Date</th>
                <th className="p-3">Time</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {(searchResult ? [searchResult] : (searchUserResults || appointmentsData?.appointments || [])).map((appt) => (
                <tr
                  key={appt.appointmentID}
                  className="hover:bg-gray-800 transition-colors duration-200"
                >
                  <td className="p-3">{appt.appointmentID}</td>2
                  <td className="p-3">{appt.userID}</td>
                  <td className="p-3">{appt.doctorID}</td>
                  <td className="p-3">{appt.appointmentDate}</td>
                  <td className="p-3">{appt.timeSlot}</td>
                  <td className="p-3">{appt.totalAmount}</td>
                  <td className="p-3">{renderStatusBadge(appt.appointmentStatus)}</td>
                  <td className="p-3 flex gap-2 items-center">
                    <button onClick={() => handleEdit(appt)} className="hover:text-indigo-400 transition-all">
                      <FaEdit size={18} />
                    </button>
                    <button
                      onClick={() => {
                        setAppointmentToDelete(appt);
                        (document.getElementById("delete_appointment_modal") as HTMLDialogElement)?.showModal();
                      }}
                      className="text-red-500 hover:text-red-600 transition-all"
                    >
                      <MdDeleteForever size={20} />
                    </button>
                    <button
                      onClick={() => handleMakePayment(appt)}
                      className="bg-blue-700 hover:bg-blue-800 text-white text-xs px-4 py-1 rounded-md transition hover:scale-105"
                    >
                      Pay
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!searchResult && !searchUserResults && !appointmentsLoading && !appointmentsData?.appointments?.length && (
        <p className="text-center text-gray-400 mt-8">No appointments found.</p>
      )}

      {appointmentsLoading && <p className="text-center text-blue-400 mt-6">Loading appointments...</p>}
      {appointmentsError && <p className="text-center text-red-400">Error fetching appointments.</p>}
    </div>
  );
};

export default Appointments;

