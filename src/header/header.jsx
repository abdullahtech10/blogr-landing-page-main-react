import { useState } from "react"
import { GiHamburgerMenu } from "react-icons/gi"
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md"
import { RxCross1 } from "react-icons/rx"

function Header() {

    const [dropdown, setDropdown] = useState(null)
    const [open, setOpen] = useState(false)

    return (
        <div className="px-[6%] min-h-[60vh] max-sm:min-h-[65vh]  bg-[linear-gradient(to_right,hsl(13,100%,72%,.9),hsl(353,100%,62%,.9)),url('assets/images/bg-pattern-intro-desktop.svg')] bg-no-repeat bg-center pt-8 rounded-bl-[50px] max-sm:bg-[linear-gradient(to_right,hsl(13,100%,72%,.9),hsl(353,100%,62%,.9)),url('/assets/images/bg-pattern-intro-mobile.svg')]">
            <nav className="flex justify-between items-center mb-20">
                <div className="flex gap-15 items-center">
                    <div>
                        <img src="assets/images/logo.svg" alt="" />
                    </div>

                    <div className={`flex gap-4 max-sm:flex-col max-sm:top-0 max-sm:fixed max-sm:bg-white max-sm:w-[85%] max-sm:mt-25 max-sm:rounded-md max-sm:items-center max-sm:py-8 max-sm:min-h-[70vh] max-sm:shadow-lg shadow-Gray-600 max-sm:gap-8 max-sm:px-[6%] max-sm:z-50 max-sm:transition-all max-sm:duration-1000  max-sm:ease-in-out max-sm:mx-auto
                        ${open ? 'max-sm:left-0 max-sm:right-0' : 'max-sm:-right-full'}`}>
                        <div className="relative max-sm:w-full ">
                            <button
                                onClick={() => setDropdown(prev => (prev === 'product' ? null : 'product'))}
                                className="text-white flex items-center max-sm:mx-auto gap-1 mb-3 cursor-pointer max-sm:text-Gray-900">
                                <span className={` ${dropdown === 'product' ? 'underline' : 'none'}`}>Product</span>
                                {dropdown === 'product' ? <MdKeyboardArrowUp className="text-white max-sm:text-Orange-300" /> : <MdKeyboardArrowDown className="text-white max-sm:text-Orange-300" />}

                            </button>
                            {dropdown === 'product' && (

                                <div className="bg-white p-4 pr-10 rounded-md text-Gray-600 absolute max-sm:relative shadow-md shadow-Gray-600  max-sm:bg-[hsl(207,13%,34%,.1)] max-sm:text-center  max-sm:shadow-sm transition-all duration-1000 ease-in-out ">
                                    <p
                                        onClick={() => setDropdown(null)}
                                        className="hover:text-Gray-900 hover:font-semibold">Overview</p>
                                    <p
                                        onClick={() => setDropdown(null)}
                                        className="hover:text-Gray-900 hover:font-semibold">Pricing</p>
                                    <p
                                        onClick={() => setDropdown(null)}
                                        className="hover:text-Gray-900 hover:font-semibold">Marketplace</p>
                                    <p
                                        onClick={() => setDropdown(null)}
                                        className="hover:text-Gray-900 hover:font-semibold">Features</p>
                                    <p

                                        className="hover:text-Gray-900 hover:font-semibold">Integrations</p>
                                </div>
                            )}
                        </div>

                        <div className="relative max-sm:w-full ">
                            <button
                                onClick={() => setDropdown(prev => (prev === 'company' ? null : 'company'))}
                                className="text-white flex items-center gap-1 mb-3 cursor-pointer max-sm:text-Gray-900 max-sm:mx-auto">
                                <span className={` ${dropdown === 'company' ? 'underline' : 'none'}`}>Company</span>

                                {dropdown === 'company' ? <MdKeyboardArrowUp className="text-white max-sm:text-Orange-300" /> : <MdKeyboardArrowDown className="text-white max-sm:text-Orange-300" />}

                            </button>
                            {dropdown === 'company' && (

                                <div className="bg-white p-4 pr-10 rounded-md text-Gray-600 absolute max-sm:relative shadow-md shadow-Gray-600 max-sm:bg-[hsl(207,13%,34%,.1)] max-sm:shadow-sm max-sm:text-center">
                                    <p className="hover:text-Gray-900 hover:font-semibold">About</p>
                                    <p className="hover:text-Gray-900 hover:font-semibold">Team</p>
                                    <p className="hover:text-Gray-900 hover:font-semibold">Blog</p>
                                    <p className="hover:text-Gray-900 hover:font-semibold">Careers</p>

                                </div>
                            )}
                        </div>

                        <div className="relative max-sm:w-full">
                            <button
                                onClick={() => setDropdown(prev => (prev === 'connect' ? null : 'connect'))}
                                className="text-white flex items-center gap-1 mb-3 cursor-pointer max-sm:text-Gray-900 max-sm:mx-auto">
                                <span className={`${dropdown === 'connect' ? 'underline' : 'none'}`}>Connect</span>
                                {dropdown === 'connect' ? <MdKeyboardArrowUp className="text-white max-sm:text-Orange-300" /> : <MdKeyboardArrowDown className="text-white max-sm:text-Orange-300" />}
                            </button>
                            {dropdown === 'connect' && (

                                <div className="bg-white p-4 pr-10 rounded-md text-Gray-600 absolute shadow-md shadow-Gray-600 max-sm:bg-[hsl(207,13%,34%,.1)] max-sm:relative max-sm:text-center max-sm:shadow-sm ">
                                    <p className="hover:text-Gray-900 hover:font-semibold">Contact</p>
                                    <p className="hover:text-Gray-900 hover:font-semibold">Newsletter</p>
                                    <p className="hover:text-Gray-900 hover:font-semibold">LinkedIn</p>
                                </div>
                            )}
                        </div>

                        <div className=" gap-2 items-center hidden max-sm:flex max-sm:flex-col max-sm:border-t max-sm:border-[hsl(207,13%,34%,.2)] max-sm:w-full max-sm:gap-6 pt-4">
                            <button className="text-white opacity-80 font-semibold max-sm:text-Gray-900">Login</button>
                            <button className="text-white py-1.5 cursor-pointer px-6 rounded-full font-semibold bg-Red-500 hover:bg-Red-400 hover:text-White">Sign Up</button>
                        </div>

                    </div>
                </div>

                <div className="flex gap-2 items-center max-sm:hidden">
                    <button className="text-white opacity-80 font-semibold">Login</button>
                    <button className="bg-white py-1.5 cursor-pointer px-6 rounded-full font-semibold text-Red-500 hover:bg-Red-400 hover:text-White">Sign Up</button>
                </div>

                <button className="hidden max-sm:inline-block"
                onClick={()=>setOpen(prev => !prev)}
                >
                 {open ? <RxCross1 className="text-White text-2xl" /> : <GiHamburgerMenu className="text-White text-2xl" />}
 
                </button>


            </nav>

            {/* hero section */}

            <section className="text-center">
                <h1 className="text-5xl font-medium text-White max-sm:text-4xl">A modern publishing platform</h1>
                <p className="text-white opacity-70 my-4">Grow your audience and build your online brand</p>
                <div className="flex gap-3 justify-center items-center">
                    <button className="bg-white py-2 px-4 rounded-full font-semibold text-Red-500 hover:bg-Red-400 hover:text-White max-sm:w-[50%]">Start for Free</button>
                    <button className="border border-White py-2 px-4 rounded-full text-White font-semibold hover:bg-white hover:text-Red-400 max-sm:w-[50%]">Learn More</button>
                </div>
            </section>

        </div>
    )
}
export default Header