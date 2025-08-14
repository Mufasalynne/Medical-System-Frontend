import { useState } from "react";
import { useSelector } from "react-redux";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { toast } from "sonner";
import { paymentsAPI, type TPayment } from "../../../features/payment/paymentsAPI";
import { appointmentsAPI, type TAppointment } from "../../../features/appointments/appointmentsAPI";
import CreatePayment from "../../AdminDashboard/payments/CreatePayment";
import UpdatePayment from "../../AdminDashboard/payments/UpdatePayment";
import DeletePayment from "../../AdminDashboard/payments/DeletePayment";
import type { RootState } from "../../../app/store";

const UserPayments = () => {
  const [selectedPayment, setSelectedPayment] = useState<TPayment | null>(null);
  const [paymentToDelete, setPaymentToDelete] = useState<TPayment | null>(null);
  const [paymentAppointment] = useState<TAppointment | null>(null);
  const [searchPaymentID, setSearchPaymentID] = useState("");
  const [searchResult, setSearchResult] = useState<TPayment | null>(null);

  const userID = useSelector((state: RootState) => state.user.user?.userID);

  const { data: userAppointmentsData } = appointmentsAPI.useGetAppointmentsByUserIdQuery(userID ?? 0, {
    skip: !userID,
  });

  const [getPaymentById] = paymentsAPI.useLazyGetPaymentByIdQuery();

  const userAppointmentIDs =
    userAppointmentsData?.appointments?.map((appt: TAppointment) => appt.appointmentID) || [];

  const {
    data: paymentsData,
    isLoading,
    error,
    refetch,
  } = paymentsAPI.useGetPaymentsQuery(undefined, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 10000,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  const handleSearch = async () => {
    setSearchResult(null);

    if (!searchPaymentID.trim()) {
      toast.info("Enter a Payment ID to search.");
      return;
    }

    try {
      const result = await getPaymentById(parseInt(searchPaymentID)).unwrap();
      if (!result.payment) {
        toast.error("Payment not found.");
      } else if (!userAppointmentIDs.includes(result.payment.appointmentID)) {
        toast.error("You can only view your own payments.");
      } else {
        setSearchResult(result.payment);
      }
    } catch {
      toast.error("Payment not found.");
    }
  };

  const handleEdit = (payment: TPayment) => {
    setSelectedPayment(payment);
    (document.getElementById("update_payment_modal") as HTMLDialogElement)?.showModal();
  };

  const handlePaymentCreated = (
    paymentID: number,
    amount: number,
    phoneNumber: string
  ) => {
    toast.success(`Payment #${paymentID} created successfully.`);
  };

  const renderPaymentRow = (payment: TPayment) => (
    <tr key={payment.paymentID} className="hover:bg-blue-800/20 transition duration-200 border-b border-blue-900">
      <td className="px-4 py-2">{payment.paymentID}</td>
      <td className="px-4 py-2">{payment.appointmentID}</td>
      <td className="px-4 py-2">KES {payment.amount}</td>
      <td className="px-4 py-2">{payment.transactionID}</td>
      <td className="px-4 py-2">{payment.paymentDate}</td>
      <td className="px-4 py-2">
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          payment.paymentStatus ? "bg-green-700 text-white" : "bg-yellow-600 text-black"
        }`}>
          {payment.paymentStatus ? "Paid" : "Pending"}
        </span>
      </td>
      <td className="flex gap-2 items-center px-4 py-2">
        <button
          className="p-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white"
          onClick={() => handleEdit(payment)}
        >
          <FaEdit size={16} />
        </button>
        <button
          className="p-2 rounded-md bg-red-600 hover:bg-red-700 text-white"
          onClick={() => {
            setPaymentToDelete(payment);
            (document.getElementById("delete_payment_modal") as HTMLDialogElement)?.showModal();
          }}
        >
          <MdDeleteForever size={18} />
        </button>
      </td>
    </tr>
  );

  const filteredPayments =
    paymentsData?.payments?.filter((p) => userAppointmentIDs.includes(p.appointmentID)) || [];

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 text-white">
      <CreatePayment
        refetch={refetch}
        appointment={paymentAppointment}
        onPaymentCreated={handlePaymentCreated}
      />
      <UpdatePayment payment={selectedPayment} refetch={refetch} />
      <DeletePayment payment={paymentToDelete} refetch={refetch} />

      <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-lg border border-blue-700 rounded-xl shadow-xl p-6">
        <h2 className="text-2xl font-semibold mb-4 text-center">My Payments</h2>

        <div className="flex flex-col sm:flex-row gap-2 justify-center mb-6">
          <input
            type="text"
            value={searchPaymentID}
            onChange={(e) => setSearchPaymentID(e.target.value)}
            placeholder="Search by Payment ID"
            className="input bg-white text-black px-3 py-2 rounded-md w-full sm:w-auto"
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>

        {isLoading && <p className="text-sm text-center">Loading payments...</p>}
        {error && <p className="text-sm text-center text-red-500">Error fetching payments.</p>}

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-blue-900 text-white uppercase">
              <tr>
                <th className="px-4 py-3">Payment ID</th>
                <th className="px-4 py-3">Appointment</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Transaction</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {searchResult
                ? renderPaymentRow(searchResult)
                : filteredPayments.map(renderPaymentRow)}
            </tbody>
          </table>
        </div>

        {!searchResult && filteredPayments.length === 0 && !isLoading && (
          <p className="text-center text-gray-300 mt-6">No Payments Found.</p>
        )}
      </div>
    </div>
  );
};

export default UserPayments;
