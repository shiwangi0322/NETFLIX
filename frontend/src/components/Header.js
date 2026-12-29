
import React from 'react';
import { IoIosArrowDropdownCircle } from "react-icons/io";
import { useSelector,useDispatch } from "react-redux";
import {API_END_POINT } from '../utils/constant';
import axios from "axios";
import { setUser } from '../redux/userSlice';
import {useNavigate} from "react-router-dom";
import toast from 'react-hot-toast';

const Header = () => {
  const user = useSelector((store) => store.user.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  //logout
  const logoutHandler = async () =>{
    try {
      const res = await axios.get(`${API_END_POINT}/logout`);
      if(res.data.success){
        toast.success(res.data.message);
      }
      console.log(res);
      dispatch(setUser(null));
      navigate("/");
    }
    catch (error){
      console.log(error);
    }
  }

  return (
    <div className='flex w-[100%] items-center justify-between px-5 bg-gradient-to-t from-transparent'>
      <img
        className='w-60'
        src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
        alt="netflix-logo"
      />

      {user && (
        <div className='flex items-center'>
          <IoIosArrowDropdownCircle size={24} color='white' className='bg-transparent' />

          <h1 className='text-lg font-medium text-black'>
            {user.fullName}
          </h1>

          <div className='ml-5'>
            <button onClick={logoutHandler}className='bg-red-800 text-white px-4 py-2'>Logout</button>
            <button className='bg-red-800 text-white px-4 py-2 ml-3'>SearchMovie</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
