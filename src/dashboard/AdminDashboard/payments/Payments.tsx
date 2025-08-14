import { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import CreatePayment from "./CreatePayment";
import UpdatePayment from "./UpdatePayment";
import DeletePayment from "./DeletePayment";
import { toast } from "sonner";
import { paymentsAPI, type TPayment } from "../../../features/payment/paymentsAPI";

const Payments = () => {
  const [selectedPayment, setSelectedPayment] = useState<TPayment | null>(null);
  const [paymentToDelete, setPaymentToDelete] = useState<TPayment | null>(null);
  const [searchId, setSearchId] = useState("");
  const [searchResult, setSearchResult] = useState<TPayment | null>(null);

  const [getPaymentById] = paymentsAPI.useLazyGetPaymentByIdQuery();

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
    if (!searchId.trim()) return;
    try {
      const result = await getPaymentById(parseInt(searchId)).unwrap();
      if (!result.payment) {
        toast.error("Payment not found.");
        setSearchResult(null);
      } else {
        setSearchResult(result.payment);
      }
    } catch (err) {
      console.error(err);
      toast.error("Payment not found.");
      setSearchResult(null);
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
    toast.success(`Payment #${paymentID} created for ${phoneNumber}`);
  };

  const renderPaymentRow = (payment: TPayment) => (
    <tr
      key={payment.paymentID}
      className="hover:bg-blue-900/30 transition duration-200 border-b border-gray-700"
    >
      <td className="px-4 py-2 text-sm">{payment.paymentID}</td>
      <td className="px-4 py-2 text-sm">{payment.appointmentID}</td>
      <td className="px-4 py-2 text-sm">KES {payment.amount}</td>
      <td className="px-4 py-2 text-sm">{payment.transactionID}</td>
      <td className="px-4 py-2 text-sm">{payment.paymentDate}</td>
      <td className="px-4 py-2">
        <span
          className={`px-2 py-1 rounded-full text-xs font-semibold ${
            payment.paymentStatus
              ? "bg-green-500/20 text-green-300"
              : "bg-yellow-500/20 text-yellow-300"
          }`}
        >
          {payment.paymentStatus ? "Paid" : "Pending"}
        </span>
      </td>
      <td className="flex gap-2 py-2">
        <button
          onClick={() => handleEdit(payment)}
          className="btn btn-sm bg-blue-600 hover:bg-blue-700 text-white rounded px-2 py-1"
        >
          <FaEdit size={16} />
        </button>
        <button
          onClick={() => {
            setPaymentToDelete(payment);
            (document.getElementById("delete_payment_modal") as HTMLDialogElement)?.showModal();
          }}
          className="btn btn-sm bg-red-600 hover:bg-red-700 text-white rounded px-2 py-1"
        >
          <MdDeleteForever size={18} />
        </button>
      </td>
    </tr>
  );

  return (
    <div className="min-h-screen p-6 bg-gradient-to-tr from-gray-900 via-blue-950 to-gray-800 text-white font-sans">
      <CreatePayment
        refetch={refetch}
        appointment={null}
        onPaymentCreated={handlePaymentCreated}
      />
      <UpdatePayment payment={selectedPayment} refetch={refetch} />
      <DeletePayment payment={paymentToDelete} refetch={refetch} />

      <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/10 shadow-2xl">
        <h2 className="text-2xl font-bold text-center mb-6">Manage Payments</h2>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
          <div className="flex gap-2 w-full sm:w-auto">
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Search Payment ID"
              className="input bg-white text-black px-3 py-2 rounded-md w-full sm:w-auto"
            />
            <button
              onClick={handleSearch}
              className="btn bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
            >
              Search
            </button>
          </div>
        </div>

        {isLoading && <p className="text-center text-sm">Loading payments...</p>}
        {error && <p className="text-center text-red-500">Error fetching payments.</p>}

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-blue-900 text-white uppercase">
              <tr>
                <th className="px-4 py-3">Payment ID</th>
                <th className="px-4 py-3">Appointment</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {searchResult
                ? renderPaymentRow(searchResult)
                : paymentsData?.payments?.map(renderPaymentRow)}
            </tbody>
          </table>
        </div>

        {!searchResult && paymentsData?.payments?.length === 0 && !isLoading && (
          <p className="text-center text-gray-400 mt-6">No Payments Found.</p>
        )}
      </div>
    </div>
  );
};

export default Payments;
