import { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import { prescriptionsAPI, type TPrescription } from "../../../features/prescription/prescriptionsAPI";
import type { RootState } from "../../../app/store";

const UserPrescriptions = () => {
  const userID = useSelector((state: RootState) => state.user.user?.userID);

  const [searchAppointmentID, setSearchAppointmentID] = useState("");
  const [searchResult, setSearchResult] = useState<TPrescription[] | null>(null);

  const { data: prescriptionsData, isLoading, error } = prescriptionsAPI.useGetPrescriptionsByUserIdQuery(
    userID ?? 0,
    {
      skip: !userID,
      refetchOnMountOrArgChange: true,
      pollingInterval: 10000,
    }
  );

  const [getByAppointmentId] = prescriptionsAPI.useLazyGetPrescriptionsByAppointmentIdQuery();

  const handleSearch = async () => {
    setSearchResult(null);

    if (searchAppointmentID.trim()) {
      try {
        const result = await getByAppointmentId(parseInt(searchAppointmentID)).unwrap();
        const ownPrescriptions = result.prescriptions.filter((p) => p.userID === userID);

        if (ownPrescriptions.length === 0) {
          toast.error("No prescriptions found for this appointment.");
        } else {
          setSearchResult(ownPrescriptions);
        }
      } catch {
        toast.error("No prescriptions found for this appointment.");
      }
    } else {
      toast.info("Enter an Appointment ID to search.");
    }
  };

  const renderPrescriptionRow = (prescription: TPrescription) => (
    <tr
      key={prescription.prescriptionID}
      className="hover:bg-blue-900/30 transition duration-200 border-b border-blue-800"
    >
      <td className="px-4 py-2">{prescription.prescriptionID}</td>
      <td className="px-4 py-2">{prescription.userID}</td>
      <td className="px-4 py-2">{prescription.doctorID}</td>
      <td className="px-4 py-2">{prescription.appointmentID}</td>
      <td className="px-4 py-2">{prescription.notes || "-"}</td>
    </tr>
  );

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 text-white">
      <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-xl border border-blue-700 rounded-xl shadow-xl p-6">
        <h2 className="text-2xl font-semibold mb-6 text-center text-blue-200">My Prescriptions</h2>

        <div className="flex flex-col sm:flex-row gap-2 justify-center mb-6">
          <input
            type="text"
            value={searchAppointmentID}
            onChange={(e) => setSearchAppointmentID(e.target.value)}
            placeholder="Search by Appointment ID"
            className="input bg-white text-black px-3 py-2 rounded-md w-full sm:w-auto"
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>

        {isLoading && <p className="text-center text-sm">Loading prescriptions...</p>}
        {error && <p className="text-red-500 text-center text-sm">Error fetching prescriptions.</p>}

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-blue-900 text-white uppercase">
              <tr>
                <th className="px-4 py-3">Prescription ID</th>
                <th className="px-4 py-3">User ID</th>
                <th className="px-4 py-3">Doctor ID</th>
                <th className="px-4 py-3">Appointment ID</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody>
              {searchResult
                ? searchResult.map(renderPrescriptionRow)
                : prescriptionsData?.prescriptions?.map(renderPrescriptionRow)}
            </tbody>
          </table>
        </div>

        {!searchResult && !isLoading && prescriptionsData?.prescriptions?.length === 0 && (
          <p className="text-center mt-4 text-gray-300">No Prescriptions Found.</p>
        )}
      </div>
    </div>
  );
};

export default UserPrescriptions;
