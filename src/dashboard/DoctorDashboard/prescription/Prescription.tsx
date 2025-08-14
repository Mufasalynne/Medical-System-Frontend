// import { useState } from "react";
// import { useSelector } from "react-redux";
// import { FaEdit } from "react-icons/fa";
// import { MdDeleteForever } from "react-icons/md";
// import { toast } from "sonner";
// import type { RootState } from "../../../app/store";
// import CreatePrescription from "./CreatePrescription";
// import { prescriptionsAPI, type TPrescription } from "../../../features/prescription/prescriptionsAPI";
// import UpdatePrescription from "../../AdminDashboard/prescription/UpdatePrescription";
// import DeletePrescription from "../../AdminDashboard/prescription/DeletePrescription";

// const DoctorPrescriptions = () => {
//   const [searchAppointmentID, setSearchAppointmentID] = useState("");
//   const [searchUserID, setSearchUserID] = useState("");
//   const [searchResults, setSearchResults] = useState<any[] | null>(null);
//   const [selectedPrescription, setSelectedPrescription] = useState<TPrescription | null>(null);
//   const [prescriptionToDelete, setPrescriptionToDelete] = useState<TPrescription | null>(null);

//   const doctorID = useSelector((state: RootState) => state.user.user?.doctorID);

//   const { data, isLoading, refetch } =
//     prescriptionsAPI.useGetPrescriptionsByDoctorIdQuery(doctorID ?? 0, {
//       skip: !doctorID,
//     });

//   const [getPrescriptionById] =
//     prescriptionsAPI.useLazyGetPrescriptionByIdQuery();
//   const [getPrescriptionsByUserId] =
//     prescriptionsAPI.useLazyGetPrescriptionsByUserIdQuery();

//   const handleSearch = async () => {
//     setSearchResults(null);
//     if (searchAppointmentID) {
//       try {
//         const res = await getPrescriptionById(parseInt(searchAppointmentID)).unwrap();
//         if (!res.prescription) {
//           toast.error("Prescription not found");
//         } else if (res.prescription.doctorID !== doctorID) {
//           toast.error("Not yours");
//         } else {
//           setSearchResults([res.prescription]);
//         }
//       } catch {
//         toast.error("Prescription not found");
//       }
//     } else if (searchUserID) {
//       try {
//         const res = await getPrescriptionsByUserId(parseInt(searchUserID)).unwrap();
//         const filtered = res.prescriptions.filter(p => p.doctorID === doctorID);
//         setSearchResults(filtered);
//         if (!filtered.length) toast.error("None found for this user");
//       } catch {
//         toast.error("None found");
//       }
//     } else {
//       toast.info("Enter appointment or user ID");
//     }
//   };

//   return (
//     <div className="p-4">
//       <UpdatePrescription prescription={selectedPrescription} refetch={refetch} />
//       <DeletePrescription prescription={prescriptionToDelete} refetch={refetch} />
//       <div className="flex gap-2 mb-4">
//         <input
//           type="text"
//           placeholder="Appointment ID"
//           value={searchAppointmentID}
//           onChange={(e) => setSearchAppointmentID(e.target.value)}
//           className="input"
//         />
//         <input
//           type="text"
//           placeholder="User ID"
//           value={searchUserID}
//           onChange={(e) => setSearchUserID(e.target.value)}
//           className="input"
//         />
//         <button className="btn btn-primary" onClick={handleSearch}>
//           Search
//         </button>
//         <button
//           className="btn btn-success"
//           onClick={() =>
//             (document.getElementById(
//               "create_prescription_modal"
//             ) as HTMLDialogElement).showModal()
//           }
//         >
//           Add Prescription
//         </button>
//       </div>

//       {isLoading && <p>Loading...</p>}

//       <table className="table">
//         <thead>
//           <tr className="bg-gray-700 text-white text-md lg:text-lg">
//             <th>ID</th>
//             <th>Appointment</th>
//             <th>User</th>
//             <th>Notes</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {(searchResults || data?.prescriptions)?.map((p) => (
//             <tr key={p.prescriptionID} className="hover:bg-gray-300 border-b border-gray-400">
//               <td className="px-4 py-2 border-r border-gray-400 lg:text-base">{p.prescriptionID}</td>
//               <td className="px-4 py-2 border-r border-gray-400 lg:text-base">{p.appointmentID}</td>
//               <td className="px-4 py-2 border-r border-gray-400 lg:text-base">{p.userID}</td>
//               <td className="px-4 py-2 border-r border-gray-400 lg:text-base">{p.notes}</td>
//               <td className="flex gap-2">
//                 <button
//                   className="btn btn-sm btn-primary text-blue-600"
//                   onClick={() => {
//                     setSelectedPrescription(p);
//                     (document.getElementById("update_prescription_modal") as HTMLDialogElement)?.showModal();
//                   }}
//                 >
//                   <FaEdit size={18} />
//                 </button>
//                 <button
//                   className="btn btn-sm btn-danger text-red-500"
//                   onClick={() => {
//                     setPrescriptionToDelete(p);
//                     (document.getElementById("delete_prescription_modal") as HTMLDialogElement)?.showModal();
//                   }}
//                 >
//                   <MdDeleteForever size={20} />
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <CreatePrescription
//         refetch={refetch}
//         appointmentID={1}
//         doctorID={doctorID ?? 0}
//         userID={1}
//       />
//     </div>
//   );
// };

// export default DoctorPrescriptions;

import { useState } from "react";
import { useSelector } from "react-redux";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { toast } from "sonner";
import type { RootState } from "../../../app/store";
import CreatePrescription from "./CreatePrescription";
import { prescriptionsAPI, type TPrescription } from "../../../features/prescription/prescriptionsAPI";
import UpdatePrescription from "../../AdminDashboard/prescription/UpdatePrescription";
import DeletePrescription from "../../AdminDashboard/prescription/DeletePrescription";

const DoctorPrescriptions = () => {
  const [searchAppointmentID, setSearchAppointmentID] = useState("");
  const [searchUserID, setSearchUserID] = useState("");
  const [searchResults, setSearchResults] = useState<any[] | null>(null);
  const [selectedPrescription, setSelectedPrescription] = useState<TPrescription | null>(null);
  const [prescriptionToDelete, setPrescriptionToDelete] = useState<TPrescription | null>(null);

  const doctorID = useSelector((state: RootState) => state.user.user?.doctorID);

  const { data, isLoading, refetch } = prescriptionsAPI.useGetPrescriptionsByDoctorIdQuery(doctorID ?? 0, {
    skip: !doctorID,
  });

  const [getPrescriptionById] = prescriptionsAPI.useLazyGetPrescriptionByIdQuery();
  const [getPrescriptionsByUserId] = prescriptionsAPI.useLazyGetPrescriptionsByUserIdQuery();

  const handleSearch = async () => {
    setSearchResults(null);
    if (searchAppointmentID) {
      try {
        const res = await getPrescriptionById(parseInt(searchAppointmentID)).unwrap();
        if (!res.prescription) {
          toast.error("Prescription not found");
        } else if (res.prescription.doctorID !== doctorID) {
          toast.error("Not yours");
        } else {
          setSearchResults([res.prescription]);
        }
      } catch {
        toast.error("Prescription not found");
      }
    } else if (searchUserID) {
      try {
        const res = await getPrescriptionsByUserId(parseInt(searchUserID)).unwrap();
        const filtered = res.prescriptions.filter((p) => p.doctorID === doctorID);
        setSearchResults(filtered);
        if (!filtered.length) toast.error("None found for this user");
      } catch {
        toast.error("None found");
      }
    } else {
      toast.info("Enter appointment or user ID");
    }
  };

  return (
    <div className="p-6 rounded-xl bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 text-white shadow-2xl">
      <UpdatePrescription prescription={selectedPrescription} refetch={refetch} />
      <DeletePrescription prescription={prescriptionToDelete} refetch={refetch} />

      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by Appointment ID"
          value={searchAppointmentID}
          onChange={(e) => setSearchAppointmentID(e.target.value)}
          className="input bg-white text-black p-2 rounded-md shadow-sm w-full sm:w-64"
        />
        <input
          type="text"
          placeholder="Search by User ID"
          value={searchUserID}
          onChange={(e) => setSearchUserID(e.target.value)}
          className="input bg-white text-black p-2 rounded-md shadow-sm w-full sm:w-64"
        />
        <button className="btn btn-primary bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow-lg" onClick={handleSearch}>
          Search
        </button>
        <button
          className="btn btn-success bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow-lg"
          onClick={() => (document.getElementById("create_prescription_modal") as HTMLDialogElement)?.showModal()}
        >
          Add Prescription
        </button>
      </div>

      {isLoading && <p className="text-blue-300 text-center animate-pulse">Loading prescriptions...</p>}

      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full table-auto">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">ID</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Appointment</th>
              <th className="px-4 py-3 text-left text-sm font-medium">User</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Notes</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-blue-900 bg-opacity-10 divide-y divide-gray-600 border-gray-700">
            {(searchResults || data?.prescriptions)?.map((p) => (
              <tr key={p.prescriptionID} className="hover:bg-gray-700">
                <td className="px-4 py-2">{p.prescriptionID}</td>
                <td className="px-4 py-2">{p.appointmentID}</td>
                <td className="px-4 py-2">{p.userID}</td>
                <td className="px-4 py-2 max-w-sm overflow-hidden text-ellipsis whitespace-nowrap">{p.notes}</td>
                <td className="px-4 py-2 flex gap-2">
                  <button
                    className="text-blue-400 hover:text-blue-300 transition"
                    onClick={() => {
                      setSelectedPrescription(p);
                      (document.getElementById("update_prescription_modal") as HTMLDialogElement)?.showModal();
                    }}
                  >
                    <FaEdit size={20} />
                  </button>
                  <button
                    className="text-red-400 hover:text-red-300 transition"
                    onClick={() => {
                      setPrescriptionToDelete(p);
                      (document.getElementById("delete_prescription_modal") as HTMLDialogElement)?.showModal();
                    }}
                  >
                    <MdDeleteForever size={22} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!isLoading && !(searchResults || data?.prescriptions?.length) && (
        <p className="text-center text-gray-400 mt-4">No prescriptions found.</p>
      )}

      <CreatePrescription
        refetch={refetch}
        appointmentID={1}
        doctorID={doctorID ?? 0}
        userID={1}
      />
    </div>
  );
};

export default DoctorPrescriptions;
