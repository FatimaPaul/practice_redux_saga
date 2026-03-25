const initialState = {
    userDetails: {
        name: "fatima",
        mobile: "03223525787"
    }
};
const userReducer = (state = initialState, action) => {
switch(action.type){
    case "GET_USER": 
        return {...state};
    case "SET_USER": 
        return {...state, userDetails: action.payload};
    default:
        return state;
}
}

export default userReducer;