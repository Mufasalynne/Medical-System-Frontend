import { useState, useEffect } from "react";
import ChangeRole from "./ChangeRole";
import { userAPI, type TUser } from "../../../features/users/userAPI";
import { toast } from "sonner";

const Users = () => {
  const { data: usersData, isLoading, error } = userAPI.useGetUsersQuery(undefined, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 60000,
  });

  const [searchID, setSearchID] = useState<string>("");
  const [searchResult, setSearchResult] = useState<TUser | null>(null);
  const [getUserById] = userAPI.useLazyGetUserByIdQuery();
  const [selectedUser, setSelectedUser] = useState<TUser | null>(null);

  useEffect(() => {
    console.log("Fetched usersData:", usersData);
  }, [usersData]);

  const handleSearch = async () => {
    if (!searchID.trim()) return;
    try {
      const result = await getUserById(parseInt(searchID)).unwrap();
      if (!result.user) {
        toast.error("No user found.");
        setSearchResult(null);
      } else {
        setSearchResult(result.user);
      }
    } catch (err) {
      console.error("Search error:", err);
      toast.error("No user found.");
      setSearchResult(null);
    }
  };

  const renderUserRow = (user: TUser) => (
    <tr
      key={user.userID}
      className="border-b border-gray-600 hover:bg-blue-800/30 transition duration-200"
    >
      <td className="px-4 py-2 text-sm">{user.userID}</td>
      <td className="px-4 py-2 text-sm">{user.firstName}</td>
      <td className="px-4 py-2 text-sm">{user.lastName}</td>
      <td className="px-4 py-2 text-sm">{user.email}</td>
      <td className="px-4 py-2 text-sm">{user.contactPhone}</td>
      <td className="px-4 py-2 text-sm">{user.address}</td>
      <td className="px-4 py-2 text-sm capitalize">{user.role}</td>
      <td className="px-4 py-2 text-sm">
        <span
          className={`px-2 py-1 rounded-full text-xs font-semibold ${
            user.isVerified
              ? "bg-green-500/20 text-green-300"
              : "bg-yellow-500/20 text-yellow-300"
          }`}
        >
          {user.isVerified ? "Verified" : "Not Verified"}
        </span>
      </td>
      <td className="px-4 py-2">
        <button
          onClick={() => {
            setSelectedUser(user);
            (document.getElementById("role_modal") as HTMLDialogElement)?.showModal();
          }}
          className="btn btn-sm bg-blue-600 hover:bg-blue-700 text-white rounded-md px-3 py-1 transition"
        >
          Change Role
        </button>
      </td>
    </tr>
  );

  return (
    <div className="p-4 min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-gray-800 text-white font-sans">
      <ChangeRole user={selectedUser} />

      <div className="max-w-7xl mx-auto bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10 shadow-2xl">
        <h2 className="text-2xl font-bold mb-4 text-center text-white">Manage Users</h2>

        {/* Search bar */}
        <div className="flex justify-center gap-2 mb-6">
          <input
            type="text"
            value={searchID}
            onChange={(e) => setSearchID(e.target.value)}
            placeholder="Search by User ID"
            className="input input-sm bg-white text-black rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleSearch}
            className="btn btn-sm bg-blue-600 hover:bg-blue-700 text-white rounded-md px-4 py-2 transition"
          >
            Search
          </button>
        </div>

        {/* Table */}
        {isLoading && <p className="text-center">Loading users...</p>}
        {error && <p className="text-red-500 text-center">Error fetching users</p>}

        {!isLoading && (
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-blue-900 text-white text-sm uppercase">
                  <th className="px-4 py-3">User ID</th>
                  <th className="px-4 py-3">First Name</th>
                  <th className="px-4 py-3">Last Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Verified</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="text-white text-sm">
                {searchResult
                  ? renderUserRow(searchResult)
                  : usersData?.map(renderUserRow)}
              </tbody>
            </table>
          </div>
        )}

        {!searchResult && usersData?.length === 0 && (
          <p className="text-center text-gray-300 mt-4">No users found.</p>
        )}
      </div>
    </div>
  );
};

export default Users;
