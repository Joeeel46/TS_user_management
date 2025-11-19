import { useSelector } from "react-redux";
import type { RootState } from '../redux/store'
import { useEffect, useState } from 'react'

import api from "../api/axios";

const Profile = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  }

  const token = useSelector((state: RootState) => state.auth.token);

  const handleSaveChanges = async () => {
    if (!validateForm()) return; 

    let imageUrl = user?.profileImage;
    if (profileImage) {
      imageUrl = await uploadImageToCloudinary(profileImage);
      console.log("new imageurl", imageUrl);
    }
    await dispatch(updateUserProfile({ name, email, phone: mob, token, profileImage: imageUrl }));
    setIsModalOpen(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setProfileImage(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">User Profile</h2>
      <p><strong>Name:</strong> {user?.name}</p>
      <p><strong>Email:</strong> {user?.email}</p>
      <div className="mt-4">
        <input type="file" onChange={handleFileChange} />
        <button
          onClick={handleUpload}
          className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
        >
          Upload
        </button>
      </div>
    </div>
  )
}

export default Profile;