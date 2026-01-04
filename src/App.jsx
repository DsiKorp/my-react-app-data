import SearchPosts from "./components/SearchPosts/SearchPosts"
import StaticComponent from "./components/StaticComponent/StaticComponent"
import UserListLoading from "./components/UserListWithLoading/UserListWithLoading"

import './App.css'

function App() {
  return (
    <>
    <UserListLoading />
      <StaticComponent />
      <SearchPosts />
    </>
  )
}

export default App
