import express from "express";
import { protect } from "../middleware/auth.js";
import {
  addCar,
  changeRoleToOwner,
  deleteCar,
  getDashboardData,
  getOwnerCars,
  toggleCarAvailability,
  updateUserImage,
} from "../controllers/ownerController.js";
import upload from "../middleware/multer.js";

const ownerRouter = express.Router();

// Change role to owner
ownerRouter.post("/change-role", protect, changeRoleToOwner);

// Add car with image upload
ownerRouter.post("/add-car", protect, upload.single("image"), addCar);

// Get all cars owned by user
ownerRouter.get("/cars", protect, getOwnerCars);

// Toggle car availability
ownerRouter.post("/toggle-car", protect, toggleCarAvailability);

// Delete (disable) car
ownerRouter.post("/delete-car", protect, deleteCar);

// Dashboard for owner
ownerRouter.get("/dashboard", protect, getDashboardData);

// Update user image - use POST instead of GET for file uploads
ownerRouter.post("/update-image", protect, upload.single("image"), updateUserImage);

export default ownerRouter;
