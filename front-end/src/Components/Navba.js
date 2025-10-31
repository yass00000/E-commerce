import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {logout} from "../redux/slices/UserSlice"
import Button from 'react-bootstrap/Button';
import "./navbar.css"

const Navba = () => {
  const {isAuth} = useSelector((state)=>state.user)
  const dispatch=useDispatch()
  return (
    <div >
       <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="/">Shopy</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            { isAuth ? 
                 ( <div>
                    <Link className='link' to="/">Home</Link>
                  <Button  onClick={()=>dispatch(logout())}>Logout</Button>
                  
                  </div>
                  ) : 
                  <div>
                    <Link className='link' to="/product">Product</Link>
                    <Link className='link' to="/register">Register</Link>
                    <Link className='link' to="/login">Login</Link>
                  </div> 
                  }
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
  )
}

export default Navba
