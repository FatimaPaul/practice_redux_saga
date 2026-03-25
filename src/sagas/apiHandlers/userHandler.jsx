import { call, put } from "redux-saga/effects";
import { setUser } from "../../redux/actions/UserAction";
import getUserApi from "../apiRequests/userApiRequest"

const userHanlder = function* () {
    try {
        const response = yield call(getUserApi);
        console.log("respone", response)
        const user = response.data;
        yield put(setUser(user))
    } catch (error) {
        console.log(error)
    }    
}

export default userHanlder;