import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import AuthWrapper from './AuthWrapper'
import UnAuthWrapper from './UnAuthWrapper'

const Home = lazy(() => import('../pages/Home'))
const SignUp = lazy(() => import('../pages/SignUp'))
const SignIn = lazy(() => import('../pages/SignIn'))

const MainRoutes = () => {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen w-full bg-[#ECFDF5] flex items-center justify-center p-4 sm:p-6 md:p-8">
                    <div className="w-full max-w-xs sm:max-w-sm bg-[#FFFFFF] rounded-2xl shadow-sm py-8 px-6 sm:py-10 sm:px-8 flex flex-col items-center justify-center gap-4 text-center">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-emerald-100 border-t-[#047857] animate-spin" />
                        <div className="flex flex-col items-center gap-1">
                            <p className="text-[#064E3B] font-semibold text-base sm:text-lg">
                                Loading page...
                            </p>
                            <span className="text-xs sm:text-sm text-emerald-700/75">
                                Please wait a moment
                            </span>
                        </div>
                    </div>
                </div>
            }
        >
            <Routes>
                <Route path='/' element={<AuthWrapper><Home /></AuthWrapper>} />
                <Route path='/signup' element={<UnAuthWrapper><SignUp /></UnAuthWrapper>} />
                <Route path='/signin' element={<UnAuthWrapper><SignIn /></UnAuthWrapper>} />
            </Routes>
        </Suspense>
    )
}

export default MainRoutes