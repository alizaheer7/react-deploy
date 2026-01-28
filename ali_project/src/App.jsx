import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import { SimpleList } from './components/SimpleList.jsx';
// import { ToDoItems } from './components/ToDoItems.jsx';
import './App.css'
//  import { PaginatedList } from './components/PaginatedList.jsx';
// import { PaginatedUsers } from "./components/PaginatedUsers";
// import { InfiniteScrolling } from './components/InfiniteScrolling';
// import { SearchWithDebounce } from './components/SearchWithDebounce';
import { LiveSearchAPI } from './components/LiveSearchAPI';
function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      {/* <h1>Hello React!</h1> */}
      {/* <SimpleList /> */}
      {/* <ToDoItems /> */}
       {/* <PaginatedList />  */}
      {/* <PaginatedUsers />
      <InfiniteScrolling />
      <SearchWithDebounce /> */}
      <LiveSearchAPI />
    </>
  )
}

export default App
