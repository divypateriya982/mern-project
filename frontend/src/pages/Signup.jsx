import { useContext } from "react"
import { DataContext } from "../context/UserContext"
import { useRef, useState } from 'react';
import dp from '../assets/user_dp.jpg'
import { useNavigate } from 'react-router-dom'
import axios from '../config/axiosConfig'
import { toast } from 'react-toastify';

const SignUp = () => {
    const navigate = useNavigate();
    const { getUserData } = useContext(DataContext);

    const file = useRef(null);
    const previewUrl = useRef(null);
    const initialState = {
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        password: "",
        backendImage: null
    }
    const [data, setData] = useState(initialState);
    const [frontendImage, setFrontendImage] = useState(dp);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    }

    return (
        <div className="min-h-screen w-full bg-[#ECFDF5] flex items-center justify-center p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-md sm:max-w-125 bg-[#FFFFFF] rounded-2xl shadow-sm flex items-center justify-center flex-col gap-6 py-8 px-6 sm:py-10 sm:px-10">
                <h1 className="text-[#064E3B] font-bold text-2xl sm:text-3xl text-center">Sign Up</h1>
                <form onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                        const formData = new FormData();
                        formData.append("firstName", data.firstName);
                        formData.append("lastName", data.lastName);
                        formData.append("username", data.username);
                        formData.append("email", data.email);
                        formData.append("password", data.password);
                        if (data.backendImage) {
                            formData.append("profileImage", data.backendImage);
                        }
                        const response = await axios.post('/api/auth/signup', formData);
                        getUserData();
                        toast(response.data.message);

                        if (previewUrl.current) {
                            URL.revokeObjectURL(previewUrl.current);
                            previewUrl.current = null;
                        }
                        setData(initialState);
                        setFrontendImage(dp);
                        if (file.current) file.current.value = '';
                    } catch (error) {
                        alert(error.response.data.message || "Sign Up failed");
                    }
                }} className="w-full flex flex-col gap-4 items-center justify-center">
                    <input onChange={(e) => {
                        const selectedfile = e.target.files?.[0];
                        if (!selectedfile) return;

                        if (previewUrl.current) {
                            URL.revokeObjectURL(previewUrl.current);
                        }
                        const imageURL = URL.createObjectURL(selectedfile);
                        previewUrl.current = imageURL;

                        setData((prev => ({ ...prev, backendImage: selectedfile })));
                        setFrontendImage(imageURL);
                    }} type="file" accept='image/*' hidden ref={file} />
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-gray-400 overflow-hidden relative shrink-0">
                        <img className="w-full h-full object-cover" src={frontendImage} alt="User profile picture" />
                        <div onClick={() => file.current?.click()} className="absolute inset-0 bg-gray-600/50 flex items-center justify-center text-white text-2xl font-medium cursor-pointer opacity-0 hover:opacity-100 transition-opacity duration-200">
                            +
                        </div>
                    </div>
                    <div className="flex flex-col min-[450px]:flex-row w-full gap-3 sm:gap-3.5">
                        <input
                            value={data.firstName}
                            onChange={handleChange}
                            type="text"
                            name="firstName"
                            placeholder="First name"
                            required
                            className="w-full flex-1 py-2 sm:py-2.5 px-3 sm:px-3.5 rounded-xl text-emerald-950 placeholder:text-emerald-700/70 border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all duration-200 text-sm sm:text-base" />
                        <input
                            value={data.lastName}
                            onChange={handleChange}
                            type="text"
                            name="lastName"
                            placeholder="Last name"
                            required
                            className="w-full flex-1 py-2 sm:py-2.5 px-3 sm:px-3.5 rounded-xl text-emerald-950 placeholder:text-emerald-700/70 border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all duration-200 text-sm sm:text-base" />
                    </div>
                    <input
                        value={data.username}
                        onChange={handleChange}
                        type="text"
                        name="username"
                        placeholder="Username"
                        required
                        className="w-full py-2 sm:py-2.5 px-3 sm:px-3.5 rounded-xl text-emerald-950 placeholder:text-emerald-700/70 border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all duration-200 text-sm sm:text-base" />
                    <input
                        value={data.email}
                        onChange={handleChange}
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                        className="w-full py-2 sm:py-2.5 px-3 sm:px-3.5 rounded-xl text-emerald-950 placeholder:text-emerald-700/70 border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all duration-200 text-sm sm:text-base" />
                    <input
                        value={data.password}
                        onChange={handleChange}
                        type="password"
                        name="password"
                        placeholder="Password"
                        required
                        className="w-full py-2 sm:py-2.5 px-3 sm:px-3.5 rounded-xl text-emerald-950 placeholder:text-emerald-700/70 border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all duration-200 text-sm sm:text-base" />
                    <button
                        type="submit"
                        className="w-full bg-[#047857] hover:bg-[#065F46] py-2 sm:py-2.5 px-4 rounded-xl text-emerald-50 font-medium text-sm sm:text-base transition-all duration-200 cursor-pointer active:scale-99">
                        Sign Up
                    </button>
                </form>
                <h3 className="text-center text-xs sm:text-sm text-emerald-950/80 font-normal">
                    Already have an account?{" "}
                    <span onClick={() => navigate('/signin')} className="text-[#047857] hover:text-[#065F46] font-semibold cursor-pointer hover:underline transition-colors duration-200">
                        Sign In
                    </span>
                </h3>
            </div>
        </div>
    );
};

export default SignUp;
