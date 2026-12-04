import { Routes, Route } from 'react-router-dom'
import SignUp from '../pages/SignUp'
import SignIn from '../pages/SignIn'
import Home from '../pages/Home'
import AuthWrapper from './AuthWrapper'
import UnAuthwrapper from './UnAuthWrapper'

const MainRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<AuthWrapper><Home /></AuthWrapper>} />
            <Route path='/signup' element={<UnAuthwrapper><SignUp /></UnAuthwrapper>} />
            <Route path='/signin' element={<UnAuthwrapper><SignIn /></UnAuthwrapper>} />
        </Routes>
    )
}

export default MainRoutes