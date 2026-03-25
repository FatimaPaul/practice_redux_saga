// const { default: axios } = require("axios")
import axios from "axios";

const getUserApi = () => {
    return axios.get("https://dummyjson.com/users/1");
}

export default getUserApi;