import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import AuthWrapper from './AuthWrapper'
import UnAuthWrapper from './UnAuthWrapper'

const SignUp = lazy(() => import('../pages/SignUp'))
const SignIn = lazy(() => import('../pages/SignIn'))
const Home = lazy(() => import('../pages/Home'))

const MainRoutes = () => {
    return (
        <Suspense fallback={<p>Loading page...</p>}>
            <Routes>
                <Route path='/' element={<AuthWrapper><Home /></AuthWrapper>} />
                <Route path='/signup' element={<UnAuthWrapper><SignUp /></UnAuthWrapper>} />
                <Route path='/signin' element={<UnAuthWrapper><SignIn /></UnAuthWrapper>} />
            </Routes>
        </Suspense>
    )
}

export default MainRoutes