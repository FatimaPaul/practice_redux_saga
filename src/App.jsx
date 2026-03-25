import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { getUser, setUser } from './redux/actions/UserAction';

function App() {
  const dispatch = useDispatch();
  const user = useSelector(store => store.user.userDetails)
  console.log(user)
  const getUserData = () => {
    dispatch(getUser())
  }
  return (
  <>
    <h1>helloworld</h1>
    <button onClick={getUserData}>Show me the user</button>
    {user && <p>{user.username} {user.phone}</p>}
  </>
  )
}

export default App
