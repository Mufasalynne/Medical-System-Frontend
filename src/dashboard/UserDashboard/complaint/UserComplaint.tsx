
import { useState } from "react";
import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { complaintsAPI, type TComplaint } from "../../../features/complaint/complaintsAPI";
import DeleteComplaint from "../../AdminDashboard/complaints/DeleteComplaint";
import UpdateComplaint from "./UpdateComplaint";
import type { RootState } from "../../../app/store";
import CreateComplaint from "./CreatePayment";

const UserComplaints = () => {
  const userID = useSelector((state: RootState) => state.user.user?.userID);

  const [searchAppointmentID, setSearchAppointmentID] = useState("");
  const [searchComplaintID, setSearchComplaintID] = useState("");
  const [searchResult, setSearchResult] = useState<TComplaint[] | null>(null);
  const [complaintToDelete, setComplaintToDelete] = useState<TComplaint | null>(null);
  const [complaintToUpdate, setComplaintToUpdate] = useState<TComplaint | null>(null);

  const { data: complaintsData, isLoading, error, refetch } = complaintsAPI.useGetComplaintsByUserIdQuery(userID ?? 0, {
    skip: !userID,
    refetchOnMountOrArgChange: true,
    pollingInterval: 10000,
  });

  const [getByAppointmentId] = complaintsAPI.useLazyGetComplaintsByAppointmentIdQuery();
  const [getByComplaintId] = complaintsAPI.useLazyGetComplaintByIdQuery();
  const [updateComplaintStatus] = complaintsAPI.useUpdateComplaintMutation();

  const handleSearch = async () => {
    setSearchResult(null);

    if (searchComplaintID.trim()) {
      try {
        const result = await getByComplaintId(parseInt(searchComplaintID)).unwrap();
        if (!result.complaint) {
          toast.error("Complaint not found.");
        } else if (result.complaint.userID !== userID) {
          toast.error("You can only view your own complaints.");
        } else {
          setSearchResult([result.complaint]);
        }
      } catch {
        toast.error("Complaint not found.");
      }
    } else if (searchAppointmentID.trim()) {
      try {
        const result = await getByAppointmentId(parseInt(searchAppointmentID)).unwrap();
        const ownComplaints = result.complaints.filter((c) => c.userID === userID);
        if (ownComplaints.length === 0) {
          toast.error("No complaints found for this appointment.");
        } else {
          setSearchResult(ownComplaints);
        }
      } catch {
        toast.error("No complaints found for this appointment.");
      }
    } else {
      toast.error("Enter a Complaint ID or Appointment ID to search.");
    }
  };

  const handleStatusChange = async (complaintID: number, newStatus: string) => {
    try {
      await updateComplaintStatus({ complaintID, status: newStatus }).unwrap();
      toast.success(`Complaint marked as ${newStatus}`);
      refetch();
    } catch {
      toast.error(`Failed to mark as ${newStatus}`);
    }
  };

  const statusColor = {
    Open: "bg-yellow-500 text-black",
    "In Progress": "bg-blue-500 text-white",
    Resolved: "bg-green-500 text-white",
    Closed: "bg-gray-400 text-black",
  };

  const renderComplaintRow = (complaint: TComplaint) => (
    <tr key={complaint.complaintID} className="hover:bg-blue-950/30 border-b border-blue-700 transition">
      <td className="px-4 py-2">{complaint.complaintID}</td>
      <td className="px-4 py-2">{complaint.userID}</td>
      <td className="px-4 py-2">{complaint.relatedAppointmentID || "-"}</td>
      <td className="px-4 py-2">{complaint.subject}</td>
      <td className="px-4 py-2">
        <span className={`px-2 py-1 text-xs rounded-full font-semibold ${statusColor[complaint.status]}`}>
          {complaint.status}
        </span>
      </td>
      <td className="flex flex-wrap gap-1 py-2 px-2">
        {["Open", "In Progress", "Resolved", "Closed"].map((status) => (
          <button
            key={status}
            onClick={() => handleStatusChange(complaint.complaintID, status)}
            className={`text-xs px-2 py-1 rounded bg-opacity-70 hover:bg-opacity-100 ${
              status === "Open"
                ? "bg-yellow-400 text-black"
                : status === "In Progress"
                ? "bg-blue-500 text-white"
                : status === "Resolved"
                ? "bg-green-600 text-white"
                : "bg-gray-400 text-black"
            }`}
          >
            {status}
          </button>
        ))}

        <button
          className="text-blue-400 hover:text-blue-300 transition"
          onClick={() => {
            setComplaintToUpdate(complaint);
            (document.getElementById("update_complaint_modal") as HTMLDialogElement)?.showModal();
          }}
        >
          <FaEdit size={16} />
        </button>
        <button
          className="text-red-400 hover:text-red-300 transition"
          onClick={() => {
            setComplaintToDelete(complaint);
            (document.getElementById("delete_complaint_modal") as HTMLDialogElement)?.showModal();
          }}
        >
          <MdDeleteForever size={16} />
        </button>
      </td>
    </tr>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-black text-white p-6">
      <CreateComplaint refetch={refetch} />
      <UpdateComplaint complaint={complaintToUpdate} refetch={refetch} />
      <DeleteComplaint complaint={complaintToDelete} refetch={refetch} />

      <div className="max-w-7xl mx-auto bg-white/10 backdrop-blur-lg rounded-xl shadow-xl p-6 border border-blue-800">
        <h2 className="text-2xl font-bold text-center text-blue-300 mb-6">📣 My Complaints</h2>

        <div className="flex flex-wrap gap-4 justify-center mb-6">
          <button
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
            onClick={() => (document.getElementById("create_complaint_modal") as HTMLDialogElement)?.showModal()}
          >
            ➕ Create Complaint
          </button>

          <input
            type="text"
            value={searchComplaintID}
            onChange={(e) => setSearchComplaintID(e.target.value)}
            placeholder="Search by Complaint ID"
            className="input bg-white text-black px-3 py-2 rounded-md"
          />
          <input
            type="text"
            value={searchAppointmentID}
            onChange={(e) => setSearchAppointmentID(e.target.value)}
            placeholder="Search by Appointment ID"
            className="input bg-white text-black px-3 py-2 rounded-md"
          />
          <button
            onClick={handleSearch}
            className="bg-white text-black px-4 py-2 rounded hover:bg-gray-300"
          >
             Search
          </button>
        </div>

        {isLoading && <p className="text-center text-sm">Loading complaints...</p>}
        {error && <p className="text-red-500 text-center text-sm">Error fetching complaints.</p>}

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm rounded overflow-hidden">
            <thead className="bg-blue-900 text-white uppercase">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Appointment</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {searchResult
                ? searchResult.map(renderComplaintRow)
                : complaintsData?.complaints?.map(renderComplaintRow)}
            </tbody>
          </table>
        </div>

        {!searchResult && complaintsData?.complaints?.length === 0 && (
          <p className="text-center mt-6 text-gray-400">No complaints found.</p>
        )}
      </div>
    </div>
  );
};

export default UserComplaints;

