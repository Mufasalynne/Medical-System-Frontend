import { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { useSelector } from "react-redux";
import UpdateAppointment from "./UpdateAppointment";
import DeleteAppointment from "./DeleteAppointment";
import CreatePayment from "../../AdminDashboard/payments/CreatePayment";
import InitiateMpesaPayment from "../../AdminDashboard/payments/InitiateMpesaPayment";
import { appointmentsAPI, type TAppointment } from "../../../features/appointments/appointmentsAPI";
import { toast } from "sonner";
import type { RootState } from "../../../app/store";

const UserAppointments = () => {
  const [selectedAppointment, setSelectedAppointment] = useState<TAppointment | null>(null);
  const [appointmentToDelete, setAppointmentToDelete] = useState<TAppointment | null>(null);
  const [paymentAppointment, setPaymentAppointment] = useState<TAppointment | null>(null);
  const [mpesaPaymentID, setMpesaPaymentID] = useState<number | null>(null);
  const [mpesaAmount, setMpesaAmount] = useState<number | null>(null);
  const [searchAppointmentID, setSearchAppointmentID] = useState("");
  const [searchResult, setSearchResult] = useState<TAppointment | null>(null);

  const userID = useSelector((state: RootState) => state.user.user?.userID);
  const [getAppointmentById] = appointmentsAPI.useLazyGetAppointmentByIdQuery();

  const {
    data: appointmentsData,
    isLoading: appointmentsLoading,
    error: appointmentsError,
    refetch,
  } = appointmentsAPI.useGetAppointmentsByUserIdQuery(userID ?? 0, {
    skip: !userID,
    refetchOnMountOrArgChange: true,
    pollingInterval: 10000,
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
    toast.info("Initiating Mpesa payment...");
    setTimeout(() => {
      const modal = document.getElementById("initiate_mpesa_payment_modal") as HTMLDialogElement;
      modal?.showModal();
      modal?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  const handleSearch = async () => {
    setSearchResult(null);
    if (!searchAppointmentID.trim()) return toast.info("Enter an Appointment ID to search.");

    try {
      const result = await getAppointmentById(parseInt(searchAppointmentID)).unwrap();
      if (!result.appointment || result.appointment.userID !== userID) {
        toast.error("Appointment not found or unauthorized.");
      } else {
        setSearchResult(result.appointment);
      }
    } catch {
      toast.error("Appointment not found.");
    }
  };

  const renderStatusBadge = (status: string) => {
    const color =
      status === "Confirmed"
        ? "bg-green-500"
        : status === "Pending"
        ? "bg-yellow-400 text-black"
        : "bg-blue-600";

    return (
      <span
        className={`animate-pulse px-3 py-1 rounded-full text-sm font-semibold shadow-md ${color}`}
      >
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] p-6 text-white font-inter">
      <CreatePayment
        refetch={refetch}
        appointment={paymentAppointment}
        onPaymentCreated={handlePaymentCreated}
      />
      <InitiateMpesaPayment
        appointment={paymentAppointment}
        paymentID={mpesaPaymentID}
        amount={mpesaAmount}
        refetch={refetch}
      />
      <UpdateAppointment appointment={selectedAppointment} refetch={refetch} />
      <DeleteAppointment appointment={appointmentToDelete} refetch={refetch} />

      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-blue-300 tracking-tight text-center">
          Your Appointments
        </h2>

        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <input
            type="text"
            value={searchAppointmentID}
            onChange={(e) => setSearchAppointmentID(e.target.value)}
            placeholder="Search by Appointment ID"
            className="bg-white/10 backdrop-blur-md border border-blue-500 text-white placeholder-blue-300 rounded-xl px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <button
            onClick={handleSearch}
            className="bg-gradient-to-r from-blue-600 to-cyan-700 hover:from-blue-700 hover:to-cyan-800 px-6 py-2 rounded-xl font-semibold text-white shadow-md hover:shadow-blue-500/50 transition-all"
          >
             Search
          </button>
        </div>

        {(appointmentsLoading || appointmentsError) && (
          <p className="text-center">{appointmentsLoading ? "Loading..." : "Error loading data."}</p>
        )}

        {(searchResult || appointmentsData?.appointments?.length) ? (
          <div className="overflow-x-auto rounded-xl shadow-xl backdrop-blur-xl bg-white/5 border border-blue-800 p-4">
            <table className="min-w-full text-sm text-left">
              <thead className="text-blue-200 bg-blue-900/70">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Doctor</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Time</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="text-gray-200">
                {(searchResult ? [searchResult] : appointmentsData?.appointments)?.map((a) => (
                  <tr key={a.appointmentID} className="hover:bg-white/10 transition-all duration-200">
                    <td className="px-6 py-4">{a.appointmentID}</td>
                    <td className="px-6 py-4">{a.userID}</td>
                    <td className="px-6 py-4">{a.doctorID}</td>
                    <td className="px-6 py-4">{a.appointmentDate}</td>
                    <td className="px-6 py-4">{a.timeSlot}</td>
                    <td className="px-6 py-4">Ksh {a.totalAmount}</td>
                    <td className="px-6 py-4">{renderStatusBadge(a.appointmentStatus)}</td>
                    <td className="px-6 py-4 flex gap-3 items-center">
                      <button onClick={() => handleEdit(a)} className="text-blue-400 hover:text-blue-300">
                        <FaEdit size={16} />
                      </button>
                      <button
                        onClick={() => {
                          setAppointmentToDelete(a);
                          (document.getElementById("delete_appointment_modal") as HTMLDialogElement)?.showModal();
                        }}
                        className="text-red-400 hover:text-red-300"
                      >
                        <MdDeleteForever size={18} />
                      </button>
                      <button
                        onClick={() => handleMakePayment(a)}
                        className="bg-gradient-to-r from-blue-700 to-blue-900 px-3 py-1 rounded-xl text-white text-xs shadow hover:scale-105 transition"
                      >
                        💳 Pay
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          !appointmentsLoading && (
            <p className="text-center text-gray-500 mt-6">No Appointments Found.</p>
          )
        )}
      </div>
    </div>
  );
};

export default UserAppointments;
