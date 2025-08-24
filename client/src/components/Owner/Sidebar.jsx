import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ownerMenuLinks, assets } from '../../assets/assets';

const Sidebar = () => {
  const location = useLocation();
  const [image, setImage] = useState(null);

  const userImage = image
    ? URL.createObjectURL(image)
    : 'https://via.placeholder.com/150'; // fallback or user's existing image

  const updateImage = () => {
    // Implement your upload logic here (optional)
    setImage(null);
  };

  return (
    <div className="relative min-h-screen md:flex flex-col items-center pt-8 max-w-60 w-full border-r border-borderColor text-sm">
      {/* Profile Image */}
      <div className="group relative">
        <label htmlFor="image">
          <img
            src={userImage}
            alt="user"
            className="h-14 w-14 rounded-full mx-auto object-cover"
          />
          <input
            type="file"
            id="image"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />
          <div className="absolute hidden top-0 right-0 left-0 bottom-0 bg-black/10 rounded-full group-hover:flex items-center justify-center cursor-pointer">
            <img src={assets.edit_icon} alt="edit" />
          </div>
        </label>
      </div>

      <p className="mt-4 mb-6 text-lg font-bold text-black text-center">Upload Your DP</p>

      {image && (
        <button
          className="absolute top-2 right-2 flex p-1 px-2 gap-1 bg-primary/10 text-primary text-xs rounded-md cursor-pointer"
          onClick={updateImage}
        >
          Save <img src={assets.check_icon} width={13} alt="save" />
        </button>
      )}

      {/* Menu Links */}
      <nav className="w-full">
        {ownerMenuLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <NavLink
              key={link.name}
              to={link.path}
              className={`flex items-center gap-2 w-full py-3 pl-4 ${
                isActive ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <img
                src={isActive ? link.coloredIcon : link.icon}
                alt={`${link.name} icon`}
                className="w-5 h-5"
              />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
