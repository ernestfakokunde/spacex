import {Routes, Route} from 'react-router-dom';
import Layout from './layout/layout';
import Dashboard from './pages/Dashboard';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';

 const App = () => {
   return (
      <Layout>
        <Routes>
          <Route path='/' element={< Dashboard />} />
          <Route path='/signIn' element={<SignIn />} />
          <Route path='/signUp' element={<SignUp />} />
        </Routes>
      </Layout>
   )
 }
 
 export default App