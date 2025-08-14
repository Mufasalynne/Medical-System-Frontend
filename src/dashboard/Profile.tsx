import { useSelector } from "react-redux";
import { type RootState } from "../app/store";
import { userAPI } from "../features/users/userAPI";
import UpdateProfile from "./AdminDashboard/manageUsers/UpdateProfile";

const Profile = () => {
  const user = useSelector((state: RootState) => state.user);
  const userID = user.user?.userID;

  const { data, isLoading, error, refetch } = userAPI.useGetUserByIdQuery(userID ?? 0, {
    skip: !userID,
  });

  return (
    <div className="min-h-screen px-4 py-10 bg-slate-900 text-white font-sans">
      {isLoading ? (
        <p className="text-center text-xl text-blue-300">Loading profile...</p>
      ) : error ? (
        <p className="text-center text-red-400 text-lg">Failed to load profile. Try again.</p>
      ) : (
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-700 backdrop-blur-md">
          <h2 className="text-3xl font-bold text-center text-cyan-300 mb-8 tracking-wide">
            Your Profile
          </h2>

          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Avatar */}
            <div className="relative group">
              <img
                src={
                  data?.user?.image_url ||
                  "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y"
                }
                alt="User Avatar"
                className="w-40 h-40 rounded-full border-4 border-cyan-400 shadow-lg group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-lg shadow-md">
                Active
              </div>
            </div>

            {/* Info */}
            <div className="grid md:grid-cols-2 gap-4 text-lg w-full">
              <p><span className="text-cyan-400 font-semibold">Name:</span> {data?.user?.firstName} {data?.user?.lastName}</p>
              <p><span className="text-cyan-400 font-semibold">User ID:</span> {data?.user?.userID}</p>
              <p><span className="text-cyan-400 font-semibold">Email:</span> {data?.user?.email}</p>
              <p><span className="text-cyan-400 font-semibold">Phone:</span> {data?.user?.contactPhone}</p>
              <p><span className="text-cyan-400 font-semibold">Address:</span> {data?.user?.address}</p>
              <p><span className="text-cyan-400 font-semibold">Role:</span> {data?.user?.role}</p>
              <p>
                <span className="text-cyan-400 font-semibold">Verified:</span>{" "}
                <span className={data?.user?.isVerified ? "text-green-400" : "text-red-400"}>
                  {data?.user?.isVerified ? "Yes ✅" : "No ❌"}
                </span>
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-10 flex justify-center">
            <button
              className="bg-cyan-600 hover:bg-cyan-500 px-6 py-2 rounded-xl text-white shadow-xl hover:shadow-cyan-500/50 transition-all duration-300"
              onClick={() =>
                (document.getElementById("update_profile_modal") as HTMLDialogElement)?.showModal()
              }
            >
              ✏️ Update Profile
            </button>
          </div>
        </div>
      )}

      {/* Modal */}
      {data?.user && <UpdateProfile user={data.user} refetch={refetch} />}
    </div>
  );
};

export default Profile;
