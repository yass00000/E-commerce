import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import {useDispatch, useSelector} from 'react-redux'
import { LoginUser } from '../redux/slices/UserSlice';
import { useNavigate } from 'react-router-dom';
import "./register.css"
const Login = () => {
   const {isAuth} = useSelector((state)=>state.user)
    const navigate=useNavigate()
    useEffect(()=>{
      if(isAuth){
        navigate('/')
      }
    },[isAuth])
    const dispatch=useDispatch()
      const { register, handleSubmit, formState: { errors } } = useForm();
      const onSubmit = (data) => {
        dispatch(LoginUser(data))
      };
      console.log(errors);

  return (
    <div>
  <div className="contact-us">
  <form onSubmit={handleSubmit(onSubmit)}>
    <input name="customerEmail" placeholder="Email" type="email" {...register("email", {required: true})} />
    <input name="customerPhone" placeholder="Password" type="text" {...register("password", {required: true})}/>
    <button type="submit">SIGN IN</button>
  </form>
</div>

    </div>
  )
}

export default Login
