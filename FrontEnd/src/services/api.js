import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

export const getVillages = () => API.get("/villages");

export const searchLand = (village, survey) =>
  API.get(`/land-litigation?village=${village}&survey=${survey}`);