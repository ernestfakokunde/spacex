import {Routes, Route} from 'react-router-dom';
import Layout from './layout/layout';
import Dashboard from './pages/Dashboard';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import ProjectDetail from './pages/ProjectDetail';

 const App = () => {
   return (
      <Routes>
        <Route path='/signIn' element={<SignIn />} />
        <Route path='/signUp' element={<SignUp />} />
        <Route path='/' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='/project/:id' element={<ProjectDetail />} />
        </Route>
      </Routes>
   )
 }
 
 export default App