import axios from "axios";

export const uploadImageToImgBB = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const response = await axios.post(
    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
    formData
  );

  if (!response.data?.success) {
    throw new Error("Image upload to ImgBB failed");
  }

  return response.data.data.display_url;
};