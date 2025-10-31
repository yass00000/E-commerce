import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import {useDispatch, useSelector} from 'react-redux'
import { RegisterUser } from '../redux/slices/UserSlice';
import { useNavigate } from 'react-router-dom';
import "./register.css"
const Register = () => {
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
        dispatch(RegisterUser(data))
      };
      console.log(errors);

  return (
    <div>
  <div className="contact-us">
  <form onSubmit={handleSubmit(onSubmit)}>
    <input placeholder="Name" required="" type="text" {...register("name", {required: true})}/>
    <input name="customerEmail" placeholder="Email" type="email" {...register("email", {required: true})} />
    <input name="customerPhone" placeholder="Password" type="text" {...register("password", {required: true, max: 12, min: 5, maxLength: 11, pattern: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/i})}/>
    <button type="submit">SIGN UP</button>
  </form>
</div>

    </div>
  )
}

export default Register
