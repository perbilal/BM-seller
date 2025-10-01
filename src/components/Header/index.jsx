import React from "react";
import { Link } from "react-router-dom";
import Badge from '@mui/material/Badge'; 
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import { MdOutlineShoppingCart } from "react-icons/md";
import Search from '../Search'; 
import { GoGitCompare } from "react-icons/go";
import { FaHeart } from "react-icons/fa";
import Tooltip from '@mui/material/Tooltip';
import Navigation from './Navigation'; 
import { MyContext } from "../../context/MyContext";


const StyledBadge = styled(Badge)(({ theme }) => ({
    '& .MuiBadge-badge': {
      right: -3,
      top: 13,
      border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
      padding: '0 4px',
    },
  }));

const Header =()=>{

    const context = useContext(MyContext);
    return(
        <header className="bg-white">
            <div className="top-strip min-h-[50px] border-t-[1px] border-gray-300 border-b-[1px]">
            <div className="container">
            <div className="flex items-center justify-between !mt-3">
                <div className="col1 w-[50%] ">
                    <p className="text-[12px] font-[500] 
                    ">Get up to 50% off new season styles,limited time only </p>
                </div>


                <div className="col2 flex items-center justify-end">
                    <ul className="flex items-center gap-3">
                        <li className="list-none ">
                       <Link to="/help-center"className="text-[12px]  link font[500] transation">Help Center</Link>
                        </li>
                        <li className="list-none">
                       <Link to="/order-Tracking"className="text-[12px] link font[500] transation">Order Tracking</Link>
                        </li>
                    </ul>
                </div>
                </div>
            </div>
            </div>
            <div className="header py-3 border-b-[1px] border-gray-300 ">
                <div className="container flex items-center justify-between">
                    <div className="col1 w-[25%]">
                        <Link to={"/"} ><img src="/logo1.png" className="h-14 w-auto"/></Link>
                    </div>
                    <div className="col2 w-[45%]">
                        <Search/>
                        </div>
                        <div className="col3 w-[30%] flex items-center pl-5">
                            <ul className="flex items-center gap-3 justify-end w-full">
                                <li className="list-none">
                                   <Link to="/login" className="link transition text-[15px] font-[400]">Login</Link>| &nbsp;
                                   <Link to="/register" className="link transition text-[15px] font-[400]">Register</Link>
                                </li>
                             <li>
                             <Tooltip title="Compare">
                             <IconButton aria-label="cart">
                               <StyledBadge badgeContent={4} color="secondary">
                              < GoGitCompare />
                               </StyledBadge>
                                </IconButton>
                                </Tooltip>
                             </li> 

                              <li>
                              <Tooltip title="Wishlist">
                             <IconButton aria-label="cart">
                               <StyledBadge badgeContent={4} color="secondary">
                              < FaHeart />
                               </StyledBadge>
                                </IconButton>
                                </Tooltip>
                             </li>

                             <li>
                             <Tooltip title="Cart">
                             <IconButton aria-label="cart"onClick={()=>context.cartOpen(true)}>
                               <StyledBadge badgeContent={4} color="secondary">
                              < MdOutlineShoppingCart />
                               </StyledBadge>
                                </IconButton>
                                </Tooltip>
                             </li>
                            </ul>
                        
                        </div>
                </div>
            </div>
             <Navigation/>
        </header>
    )
}
export default Header;