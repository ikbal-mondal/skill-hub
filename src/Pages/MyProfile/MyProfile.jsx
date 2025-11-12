import { useState } from "react";
import { updateProfile } from "firebase/auth";
import {
  User,
  Mail,
  Edit2,
  Upload,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { auth } from "../../firebase/firebase.config";

const MyProfile = () => {
  const user = auth.currentUser;
  const [editMode, setEditMode] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(user, { displayName, photoURL });
      alert("✅ Profile updated successfully!");
      setEditMode(false);
      window.location.reload();
    } catch (error) {
      alert("❌ Error updating profile: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4 py-12">
      <div className="w-full max-w-6xl bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col md:flex-row overflow-hidden">
        <div className="md:w-1/3 bg-indigo-50 dark:bg-gray-900 flex flex-col items-center justify-center p-8 gap-4">
          <div className="relative w-36 h-36 md:w-44 md:h-44">
            <img
              src={
                photoURL || "https://easimages.basnop.com/default-image_600.png"
              }
              alt="User Avatar"
              className="w-full h-full rounded-full border-4 border-indigo-500 object-cover shadow-lg"
            />
          </div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-4">
            {user?.displayName || "Your Name"}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 flex items-center gap-2 mt-1">
            <Mail size={16} /> {user?.email}
          </p>

          <div className="mt-4">
            {user?.displayName ? (
              <span className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                <CheckCircle className="w-4 h-4" /> Your Profile is Updated
              </span>
            ) : (
              <span className="flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                <AlertCircle className="w-4 h-4" />
                Please Update your Profile
              </span>
            )}
          </div>

          {!editMode && (
            <button
              onClick={() => setEditMode(true)}
              className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-md transition-all"
            >
              <Edit2 size={18} /> Update Profile
            </button>
          )}
        </div>

        {editMode ? (
          <div className="md:w-2/3 p-8 bg-white dark:bg-gray-800">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
              Edit Profile
            </h3>
            <form onSubmit={handleUpdateProfile} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Profile Image URL
                </label>
                <div className="flex items-center gap-2">
                  <Upload size={18} className="text-indigo-500" />
                  <input
                    type="url"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                    placeholder="Enter image URL"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 mt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold shadow-md transition-all"
                >
                  {loading ? "Updating..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={() => setEditMode(false)}
                  className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-3 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="md:w-2/3 p-8 bg-white dark:bg-gray-800 flex items-center justify-center">
            {user?.displayName ? (
              <div>
                <p className="bg-sky-100 p-12 rounded">
                  <h2 className="text-2xl md:text-5xl font-bold text-gray-800 dark:text-gray-100">
                    Welcome,{" "}
                    <span className="text-sky-500">
                      {user?.displayName || "User"}
                    </span>
                  </h2>
                </p>
              </div>
            ) : (
              <div className=" bg-yellow-100 rounded p-8">
                <div className="md:w-2/3 p-8 flex flex-col justify-center gap-6">
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
                    Why Update Your Profile?
                  </h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
                    <li>Get personalized recommendations.</li>
                    <li>Access all features.</li>
                  </ul>

                  <p className="text-gray-500 dark:text-gray-400 mt-4 text-sm">
                    Updating your profile takes less than a minute and helps you
                    enjoy the full experience.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
