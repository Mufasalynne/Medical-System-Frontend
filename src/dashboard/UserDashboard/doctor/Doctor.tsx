import { useState } from "react";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { doctorsAPI, type TDoctor } from "../../../features/doctor/doctorsAPI";
import type { RootState } from "../../../app/store";
import CreateAppointment from "../appointment/BookAppointment";
import { Search, CalendarPlus } from "lucide-react";

const UserDoctors = () => {
  const [searchSpecialization, setSearchSpecialization] = useState("");
  const [searchResults, setSearchResults] = useState<TDoctor[] | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<TDoctor | null>(null);

  const userID = useSelector((state: RootState) => state.user.user?.userID);

  const {
    data: doctorsData,
    isLoading,
    error,
  } = doctorsAPI.useGetDoctorsQuery(undefined, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 10000,
  });

  const handleSearch = () => {
    setSearchResults(null);

    if (searchSpecialization.trim()) {
      const filtered = doctorsData?.doctors?.filter((doc) =>
        doc.specialization.toLowerCase().includes(searchSpecialization.toLowerCase())
      );

      if (!filtered || filtered.length === 0) {
        toast.error("No doctors found for this specialization.");
      } else {
        setSearchResults(filtered);
      }
    } else {
      toast.info("Enter a specialization to search.");
    }
  };

  const renderDoctorRow = (doctor: TDoctor) => (
    <tr
      key={doctor.doctorID}
      className="hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors border-b border-gray-200 text-sm lg:text-base"
    >
      <td className="px-4 py-3">{doctor.doctorID}</td>
      <td className="px-4 py-3 font-medium">{doctor.firstName} {doctor.lastName}</td>
      <td className="px-4 py-3">{doctor.specialization}</td>
      <td className="px-4 py-3">{doctor.contactPhone || "-"}</td>
      <td className="px-4 py-3">{doctor.availableDays || "-"}</td>
      <td className="px-4 py-3">
        <button
          onClick={() => {
            setSelectedDoctor(doctor);
            (document.getElementById("create_appointment_modal") as HTMLDialogElement)?.showModal();
          }}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-md shadow hover:scale-105 transition-transform duration-200"
        >
          <CalendarPlus className="w-5 h-5" />
          Book
        </button>
      </td>
    </tr>
  );

  return (
    <div className="w-full p-4">
      <CreateAppointment
        refetch={doctorsAPI.useGetDoctorsQuery(undefined).refetch}
        prefillDoctorID={selectedDoctor?.doctorID}
        prefillUserID={userID}
      />

      <div className="max-w-3xl mx-auto my-6">
        <div className="flex items-center gap-4">
          <input
            type="text"
            value={searchSpecialization}
            onChange={(e) => setSearchSpecialization(e.target.value)}
            placeholder="Search by Specialization"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />
          <button
            onClick={handleSearch}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow transition"
          >
            <Search className="w-4 h-4" />
            Search
          </button>
        </div>
      </div>

      {isLoading && (
        <p className="text-center text-blue-600 animate-pulse">Loading doctors...</p>
      )}
      {error && (
        <p className="text-center text-red-500">Error fetching doctors.</p>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto text-left border border-gray-300 shadow-lg">
          <thead className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white">
            <tr>
              <th className="px-4 py-3">Doctor ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Specialization</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Available Days</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900">
            {searchResults
              ? searchResults.map(renderDoctorRow)
              : doctorsData?.doctors?.map(renderDoctorRow)}
          </tbody>
        </table>
      </div>

      {!searchResults && !isLoading && doctorsData?.doctors?.length === 0 && (
        <p className="text-center text-gray-500 mt-6">
          No Doctors Available.
        </p>
      )}
    </div>
  );
};

export default UserDoctors;
