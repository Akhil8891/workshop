import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <AppBar>
        <Toolbar>
          <h1>Employee</h1>&nbsp; &nbsp;
          <Link to="/Add">
            <Button variant='contained'>Add</Button></Link> &nbsp; &nbsp;
          <Link to='/view'>
            <Button variant='contained'>view</Button></Link> &nbsp; &nbsp;


        </Toolbar>


</AppBar>



    </div>
  )
}

export default Navbar