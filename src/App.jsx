import React from "react"
import UserList from "./components/UserList.jsx"
import { createRoot } from 'react-dom/client';

export function App() {

  return (
      <UserList/>
  )
}

const root = createRoot(document.getElementById('root'))
root.render(<UserList />);

export default App
