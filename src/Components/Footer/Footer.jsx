import React from 'react';
import ximg from "../../assets/x.png"
import lnimg from "../../assets/ln.png"
import fbimg from "../../assets/fb.png"
import mailimg from "../../assets/mail.png"




const Footer = () => {
    return (
        <div>
            <footer className=" bg-black text-[#FAFAFA] md:p-5 p-5">
                <div className='footer sm:footer-horizontal border-b-1 p-5 md:p-20'>
                    <aside>
                    <h3 className='font-bold text-2xl'>CS — Ticket System</h3>
                    <p>
                        CS — Ticket System is a platform designed <br /> to manage support tickets efficiently <br />and streamline communication between users <br />and support teams.
                    </p>
                </aside>
                <nav>
                    <h6 className="footer-title text-xl">Company</h6>
                    <a className="link link-hover">About Us</a>
                    <a className="link link-hover">Our Mission</a>
                    <a className="link link-hover">Contact Saled</a>
                </nav>
                <nav>
                    <h6 className="footer-title text-xl">Services</h6>
                    <a className="link link-hover">Products & Services</a>
                    <a className="link link-hover">Customer Stories</a>
                    <a className="link link-hover">Download Apps</a>
                </nav>
                <nav>
                    <h6 className="footer-title text-xl">Information</h6>
                    <a className="link link-hover">Terms of use</a>
                    <a className="link link-hover">Privacy policy</a>
                    <a className="link link-hover">Join Us</a>
                </nav>
                <nav>
                    <h6 className="footer-title text-xl">Social</h6>
                    <div className='flex items-center gap-2'><img className='h-5 w-5' src={ximg} /><a className="link link-hover" > @CS — Ticket System</a></div>
                    <div className='flex items-center gap-2'><img className='h-5 w-5' src={lnimg} /><a className="link link-hover" > @CS — Ticket System</a></div>
                    <div className='flex items-center gap-2'><img className='h-5 w-5' src={fbimg} /><a className="link link-hover" > @CS — Ticket System</a></div>
                    <div className='flex items-center gap-2'><img className='h-5 w-5' src={mailimg} /><a className="link link-hover" > support@cst.com</a></div>
                    
                </nav>
                </div>
                <h3 className='flex justify-center items-center pt-5'>© 2025 CS — Ticket System. All rights reserved.</h3>
            </footer>
        </div>
    );
};

export default Footer;