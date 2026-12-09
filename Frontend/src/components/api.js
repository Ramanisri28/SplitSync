import axios from "axios"

const API = axios.create({
    baseURL: "https://split-sync-or1w.vercel.app"
})
export default API