import app from "./app.js";
import cloudinary from "cloudinary";
console.log("Cloud Name:", !!process.env.CLOUDINARY_CLOUD_NAME);
console.log("API Key:", !!process.env.CLOUDINARY_API_KEY);
console.log("API Secret:", !!process.env.CLOUDINARY_API_SECRET);

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

app.listen(process.env.PORT, () => {
  console.log(`Server listening at port ${process.env.PORT}`);
});
