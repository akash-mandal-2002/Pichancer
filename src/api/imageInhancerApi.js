import axios from "axios";

const API_KEY = "wxnexbvm34w1xvvvm";
const base_url = "https://techhk.aoscdn.com";

const fetchImage = async (taskId) => {
  const { data } = await axios.get(
    `${base_url}/api/tasks/visual/scale/${taskId}`,
    {
      headers: {
        "X-API-KEY": API_KEY,
      },
    }
  );

  return data.data.image;
};

export const imageEnhancer = async (file) => {
  try {
    const taskId = await uploadImage(file);
    console.log(taskId);
    
    const enhancedImage = await fetchImage(taskId);
    console.log(enhancedImage);

    return enhancedImage;
  } catch (error) {
    console.log(error);
  }
};

const uploadImage = async (file) => {
  const fromData = new FormData();
  fromData.append("image_file", file);
  const { data } = await axios.post(
    `${base_url}/api/tasks/visual/scale`,
    fromData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        "X-API-KEY": API_KEY,
      },
    }
  );
  return data.data.task_id;
};
