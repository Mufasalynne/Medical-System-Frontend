import { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { toast } from "sonner";
import UpdatePrescription from "./UpdatePrescription";
import DeletePrescription from "./DeletePrescription";
import { prescriptionsAPI, type TPrescription } from "../../../features/prescription/prescriptionsAPI";

const Prescriptions = () => {
  const [searchUserID, setSearchUserID] = useState("");
  const [searchAppointmentID, setSearchAppointmentID] = useState("");
  const [searchResult, setSearchResult] = useState<TPrescription[] | null>(null);
  const [selectedPrescription, setSelectedPrescription] = useState<TPrescription | null>(null);
  const [prescriptionToDelete, setPrescriptionToDelete] = useState<TPrescription | null>(null);

  const { data: prescriptionsData, isLoading, error, refetch } = prescriptionsAPI.useGetPrescriptionsQuery(undefined, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 10000,
  });

  const [getByUserId] = prescriptionsAPI.useLazyGetPrescriptionsByUserIdQuery();
  const [getByAppointmentId] = prescriptionsAPI.useLazyGetPrescriptionsByAppointmentIdQuery();

  const handleSearch = async () => {
    setSearchResult(null);
    if (searchUserID.trim()) {
      try {
        const result = await getByUserId(parseInt(searchUserID)).unwrap();
        if (!result.prescriptions?.length) {
          toast.error("No prescriptions found for this user.");
        } else {
          setSearchResult(result.prescriptions);
        }
      } catch {
        toast.error("No prescriptions found for this user.");
      }
    } else if (searchAppointmentID.trim()) {
      try {
        const result = await getByAppointmentId(parseInt(searchAppointmentID)).unwrap();
        if (!result.prescriptions?.length) {
          toast.error("No prescriptions found for this appointment.");
        } else {
          setSearchResult(result.prescriptions);
        }
      } catch {
        toast.error("No prescriptions found for this appointment.");
      }
    } else {
      toast.info("Enter a User ID or Appointment ID to search.");
    }
  };

  const renderPrescriptionRow = (prescription: TPrescription) => (
    <tr key={prescription.prescriptionID} className="hover:bg-white/5 border-b border-gray-700 transition-all duration-200">
      <td className="px-4 py-2">{prescription.prescriptionID}</td>
      <td className="px-4 py-2">{prescription.userID}</td>
      <td className="px-4 py-2">{prescription.doctorID}</td>
      <td className="px-4 py-2">{prescription.appointmentID}</td>
      <td className="px-4 py-2">{prescription.notes || "-"}</td>
      <td className="flex gap-2 px-4 py-2">
        <button
          className="p-2 rounded-lg bg-blue-800 hover:bg-blue-600 text-white shadow transition-all duration-200"
          onClick={() => {
            setSelectedPrescription(prescription);
            (document.getElementById("update_prescription_modal") as HTMLDialogElement)?.showModal();
          }}
        >
          <FaEdit size={16} />
        </button>
        <button
          className="p-2 rounded-lg bg-red-800 hover:bg-red-600 text-white shadow transition-all duration-200"
          onClick={() => {
            setPrescriptionToDelete(prescription);
            (document.getElementById("delete_prescription_modal") as HTMLDialogElement)?.showModal();
          }}
        >
          <MdDeleteForever size={18} />
        </button>
      </td>
    </tr>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white p-6 font-sans">
      <UpdatePrescription prescription={selectedPrescription} refetch={refetch} />
      <DeletePrescription prescription={prescriptionToDelete} refetch={refetch} />

      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-cyan-400 drop-shadow-lg"> Prescription Manager</h1>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <input
            type="text"
            value={searchUserID}
            onChange={(e) => setSearchUserID(e.target.value)}
            placeholder="Search by User ID"
            className="bg-white/10 border border-cyan-500 rounded-xl px-4 py-2 placeholder-cyan-300 text-white focus:outline-none focus:ring-2 focus:ring-cyan-600 transition"
          />
          <input
            type="text"
            value={searchAppointmentID}
            onChange={(e) => setSearchAppointmentID(e.target.value)}
            placeholder="Search by Appointment ID"
            className="bg-white/10 border border-cyan-500 rounded-xl px-4 py-2 placeholder-cyan-300 text-white focus:outline-none focus:ring-2 focus:ring-cyan-600 transition"
          />
          <button
            onClick={handleSearch}
            className="bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-700 hover:to-blue-800 px-6 py-2 rounded-xl text-white font-semibold shadow-lg hover:scale-105 transition-all"
          >
            Search
          </button>
        </div>

        {isLoading && <p className="text-center text-cyan-400">Loading prescriptions...</p>}
        {error && <p className="text-center text-red-500">Error fetching prescriptions.</p>}

        <div className="overflow-x-auto rounded-xl bg-white/5 backdrop-blur-md shadow-lg border border-cyan-700">
          <table className="min-w-full text-sm">
            <thead className="bg-cyan-800 text-cyan-100 uppercase">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Doctor</th>
                <th className="px-4 py-3">Appointment</th>
                <th className="px-4 py-3">Notes</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="text-white">
              {searchResult
                ? searchResult.map(renderPrescriptionRow)
                : prescriptionsData?.prescriptions?.map(renderPrescriptionRow)}
            </tbody>
          </table>
        </div>

        {!searchResult && !isLoading && prescriptionsData?.prescriptions?.length === 0 && (
          <p className="mt-6 text-center text-gray-400">No Prescriptions Found.</p>
        )}
      </div>
    </div>
  );
};

export default Prescriptions;
