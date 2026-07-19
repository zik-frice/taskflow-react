
import Header from './components/Header';
import Footer from './components/Footer';
import SearchBar from './components/SearchBar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filter from './components/Filter';

function App() {

  return (
   <>
   <Header />
   <TaskForm />
   <SearchBar />
   <Filter />
   <TaskList />
   <Footer />
   </>
  );
}

export default App;