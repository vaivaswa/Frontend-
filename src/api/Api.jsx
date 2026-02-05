// import axios from "axios";

// export const api = axios.create({
//   baseURL: "http://localhost:5000", // change this to your backend URL
// });
import axios from "axios";

const BASE_URL = process.env.REACT_APP_API;

const Api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default Api;
