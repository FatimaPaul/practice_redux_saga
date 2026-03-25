import { combineReducers } from "redux";
import userReducer from "./UserReducer";

const reducer = combineReducers({
   user: userReducer
})

export default reducer;