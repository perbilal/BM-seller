import React from 'react';
import { LiaShippingFastSolid } from 'react-icons/lia';
import { PiKeyReturnLight } from 'react-icons/pi';
import { BsWallet2 } from 'react-icons/bs';
import { LiaGiftSolid } from 'react-icons/lia';
import { BiSupport } from 'react-icons/bi';
import { Link } from 'react-router-dom';
import { IoChatboxOutline } from 'react-icons/io5';
import { Button } from '@mui/material';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { FaFacebookF } from 'react-icons/fa';
import { AiOutlineYoutube } from 'react-icons/ai';
import { FaPinterestP } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
  <>
    <footer className='py-6 bg-[#fdfdfd]'>
      <div className='container'>
     <div className='flex items-center justify-center gap-2 py-8 pb-8'>
        <div className='col flex items-center justify-center flex-col  group w-[20%]'>
            <LiaShippingFastSolid className='text-[40px] transition-all duration-200
             group-hover:text-primary group-hover:-translate-y-1'/>
            <h3 className='text-[18px] font-[600]'>Free shipping</h3>
           <p className='text-[14px] font-[400]'>For all Orders Over 2000rs</p> 
        </div>

        <div className='col flex items-center justify-center flex-col  group w-[20%]'>
            < PiKeyReturnLight className='text-[40px] transition-all duration-200
             group-hover:text-primary group-hover:-translate-y-1'/>
            <h3 className='text-[18px] font-[600]'>15Days Return</h3>
           <p className='text-[14px] font-[400]'>For an Exchange product</p> 
        </div>

        <div className='col flex items-center justify-center flex-col  group w-[20%]'>
            <BsWallet2 className='text-[40px] transition-all duration-200
             group-hover:text-primary group-hover:-translate-y-1'/>
            <h3 className='text-[18px] font-[600]'>Secured payment</h3>
           <p className='text-[14px] font-[400]'>Payments Card Accepted</p> 
        </div>

        <div className='col flex items-center justify-center flex-col  group w-[20%]'>
            < LiaGiftSolid className='text-[40px] transition-all duration-200
             group-hover:text-primary group-hover:-translate-y-1'/>
            <h3 className='text-[18px] font-[600]'>Special Gifts</h3>
           <p className='text-[14px] font-[400]'>Over First Product Order</p> 
        </div>

        <div className='col flex items-center justify-center flex-col  group w-[20%]'>
            <BiSupport className='text-[40px] transition-all duration-200
             group-hover:text-primary group-hover:-translate-y-1'/>
            <h3 className='text-[18px] font-[600]'>Support 24/7</h3>
           <p className='text-[14px] font-[400]'>Contact Us Anytime </p> 
        </div>
     </div>
     <br/>
     <hr />
     <div className='footer flex py-8'>
        <div className='part1 w-[25%] border-r border-[rgba(0,0,0,0.2)]'>
            <h2 className='text-[18px] font-[600] mb-4'>Contact us</h2>
            <p className='text-[14px] font-[400]'>islambad i8 markaz <br/>
            shop num 45</p>
            <Link className='link' to="mailto:budgemart87@gmail.com">budgemart87@gmail.com</Link>
            <span className='text-[25px] font-[500] block w-full mt-3 text-primary mb-5'>03175600667</span>
           
           
            <div className='flex items-center gap-2'>
                <IoChatboxOutline className='text-[40px] text-primary'/>
                <span className='text-[18px] font-[600] pl-2'>Online Chat <br/>With Expert</span>
            </div>
        </div>

        <div className='part2 w-[40%] flex pl-8'>
            <div className='part2_col1 w-[50%] '>
                <h2 className='text-[18px] font-[600] mb-4'>Products</h2>
                <ul className='list'>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>Price drops</Link>
                    </li>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>New products</Link>
                    </li>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>Best Sale</Link>
                    </li>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>Contact us</Link>
                    </li>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>Site map</Link>
                    </li>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>Stores</Link>
                    </li>
                </ul>
            </div>

            <div className='part2_col2 w-[50%] '>
                <h2 className='text-[20px] font-[600] mb-4'>Our Company</h2>
                <ul className='list'>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>Delivery</Link>
                    </li>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>Legal Notices</Link>
                    </li>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>Terms and Conditions</Link>
                    </li>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>About Us</Link>
                    </li>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>Secure payment</Link>
                    </li>
                    <li className='list-none text-[13px] w-full mb-2'>
                        <Link to="/" className='link'>Login</Link>
                    </li>
                </ul>
            </div>
        </div>

        <div className='part2 w-[35%] flex pl-8 flex-col pr-8'>
     <h2 className='text-[18px] font-[600] !mb-2'>Subscribe to Newsletter</h2>
     <p className='text-[13px]'>Subscribe to our lattest newsletter to get news about special discounts</p>

        <form className="!mt-4">
        <input type="text" className='w-full h-[30px] border outline-none pl-4 pr-4 rounded-sm !mb-4 focus:border-[#000]
        'placeholder='Your Email Address' />

        <Button className="btn-org">SUBSCRIBE</Button>

        <FormControlLabel control={<Checkbox  />} label="I agree to the terms and conditions and the privacy policy"/>
        </form>

     </div>

     </div>
      </div>
    </footer>

    <div className='bottomstrip border-t border-[rgba(0,0,0,0.1)] py-3 bg-white'>
        <div className='container flex items-center justify-between'>
         
          <ul className='flex items-center'>
            <li className='list-none'>
            <Link to="/" target='_blank' className='w-[35px] h-[35px] rounded-full
            border-[rgba(0,0,0,0.1)] flex items-center justify-center  group hover:bg-primary transition-all'>
            <FaFacebookF className='text-[15px]  group-hover:text-white'/>
            </Link>
            </li>
            <li className='list-none'>
            <Link to="/" target='_blank' className='w-[35px] h-[35px] rounded-full
            border-[rgba(0,0,0,0.1)] flex items-center justify-center  group hover:bg-primary transition-all'>
            < AiOutlineYoutube className='text-[20px]  group-hover:text-white'/>
            </Link>
            </li>
            <li className='list-none'>
            <Link to="/" target='_blank' className='w-[35px] h-[35px] rounded-full
            border-[rgba(0,0,0,0.1)] flex items-center justify-center  group hover:bg-primary transition-all'>
            <FaPinterestP className='text-[15px]  group-hover:text-white'/>
            </Link>
            </li>
            
            <li className='list-none'>
            <Link to="/" target='_blank' className='w-[35px] h-[35px] rounded-full
            border-[rgba(0,0,0,0.1)] flex items-center justify-center  group hover:bg-primary transition-all'>
            <FaInstagram  className='text-[15px]  group-hover:text-white'/>
            </Link>
            </li>
          </ul>

          <p className='text-[13px] text-center mb-0'>
            @2025 -Budge Mart all rights reserve
            </p>

        <div className='flex items-center'>
            <img src="/" alt="image" />
            <img src="/" alt="image" />
            <img src="/" alt="image" />
            <img src="/" alt="image" />
            <img src="/" alt="image" />
        </div>
        </div>
    </div>
  </>
  )
}

export default Footer
