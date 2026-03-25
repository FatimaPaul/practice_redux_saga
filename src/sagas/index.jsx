import { takeLatest } from "redux-saga/effects";
import userHanlder from "./apiHandlers/userHandler";

export default function* sagaWatcher(){
    yield takeLatest("GET_USER", userHanlder);
}