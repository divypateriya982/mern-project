import { useContext } from "react"
import { DataContext } from "../context/UserContext"
import dp from "../assets/user_dp.jpg"
import axios from "../config/axiosConfig"
import { toast } from "react-toastify"

const Home = () => {
    const { userData, setUserData } = useContext(DataContext);

    return (
        <div className="min-h-screen w-full bg-[#ECFDF5] flex items-center justify-center p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-md sm:max-w-lg bg-[#FFFFFF] rounded-2xl shadow-sm flex flex-col items-center gap-6 py-8 px-6 sm:py-10 sm:px-10">
                <div className="flex flex-col items-center gap-3 text-center">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-[#047857]/30 overflow-hidden shrink-0 shadow-sm">
                        <img
                            className="w-full h-full object-cover"
                            src={userData.profileImage || dp}
                            alt="User profile"
                        />
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <h1 className="text-[#064E3B] font-bold text-2xl sm:text-3xl wrap-break-word">
                            {userData.firstName} {userData.lastName}
                        </h1>
                        <span className="text-xs sm:text-sm font-medium text-[#047857] bg-[#ECFDF5] px-3 py-1 rounded-full">
                            @{userData.username}
                        </span>
                    </div>
                </div>

                <div className="w-full bg-[#ECFDF5]/60 border border-emerald-100 rounded-xl p-4 sm:p-5 flex flex-col gap-3.5">
                    <div className="grid grid-cols-1 min-[450px]:grid-cols-2 gap-3.5">
                        <div className="flex flex-col gap-0.5">
                            <span className="text-xs font-medium text-emerald-700/80 uppercase tracking-wide">
                                First Name
                            </span>
                            <span className="text-sm sm:text-base font-medium text-emerald-950 wrap-break-word">
                                {userData.firstName}
                            </span>
                        </div>
                        <div className="flex flex-col gap-0.5">
                            <span className="text-xs font-medium text-emerald-700/80 uppercase tracking-wide">
                                Last Name
                            </span>
                            <span className="text-sm sm:text-base font-medium text-emerald-950 wrap-break-word">
                                {userData.lastName}
                            </span>
                        </div>
                    </div>

                    <div className="h-px bg-emerald-100 w-full" />

                    <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-medium text-emerald-700/80 uppercase tracking-wide">
                            Username
                        </span>
                        <span className="text-sm sm:text-base font-medium text-emerald-950 wrap-break-word">
                            @{userData.username}
                        </span>
                    </div>

                    <div className="h-px bg-emerald-100 w-full" />

                    <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-medium text-emerald-700/80 uppercase tracking-wide">
                            Email
                        </span>
                        <span className="text-sm sm:text-base font-medium text-emerald-950 break-all">
                            {userData.email}
                        </span>
                    </div>
                </div>

                <button
                    onClick={async () => {
                        try {
                            const response = await axios.post("/api/auth/signout");
                            setUserData(null);
                            toast(response.data.message);
                        } catch (error) {
                            alert(error.response?.data?.message || "Sign Out failed");
                        }
                    }}
                    type="button"
                    className="w-full bg-[#047857] hover:bg-[#065F46] py-2 sm:py-2.5 px-4 rounded-xl text-emerald-50 font-medium text-sm sm:text-base transition-all duration-200 cursor-pointer active:scale-99">
                    Sign Out
                </button>
            </div>
        </div>
    )
}

export default Home