import reducer from "./redux/reducers/reducer";
import { applyMiddleware, createStore } from "redux";
import createSagaMiddleware from "redux-saga"; // ✅ no curly braces = default import
import sagaWatcher from "./sagas";

const sagaMiddleware = createSagaMiddleware();
const middlewares = [sagaMiddleware];

const store = createStore(
    reducer,
    {}, // ✅ empty initial state
    applyMiddleware(...middlewares)
);

sagaMiddleware.run(sagaWatcher);

export default store;