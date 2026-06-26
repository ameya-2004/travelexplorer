import axios from "axios";

const api = axios.create({
 baseURL: "https://travelbackend-jq2i.onrender.com/"
});

export default api;