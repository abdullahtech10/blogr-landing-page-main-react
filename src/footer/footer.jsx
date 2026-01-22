function Footer(){
    return(
        <div className="px-[6%] flex justify-between bg-Gray-900 py-8 rounded-tr-[60px] mt-5 max-sm:flex-col max-sm:gap-10  max-sm:items-center">
            <div>
                <img src="/assets/images/logo.svg" alt="" className="max-sm:mx-auto"/>
            </div>
            <div className="text-white max-sm:text-center">
                <h3 className="font-medium mb-4 max-sm:text-2xl">Product</h3>
                <p className="opacity-80 hover:underline">Overview</p>
                <p className="opacity-80 hover:underline">Pricing</p>
                <p className="opacity-80 hover:underline">Marketplace</p>
                <p className="opacity-80 hover:underline">Features</p>
                <p className="opacity-80 hover:underline">Integrations</p>
            </div>
            <div className="text-white max-sm:text-center">
                <h3 className="font-medium mb-4 max-sm:text-2xl">Company</h3>
                <p className="opacity-80 hover:underline">About</p>
                <p className="opacity-80 hover:underline">Team</p>
                <p className="opacity-80 hover:underline">Blog</p>
                <p className="opacity-80 hover:underline">Careers</p>
            </div>
            <div  className="text-white max-sm:text-center">
                <h3 className="font-medium mb-4 max-sm:text-2xl">Connect</h3>
                <p className="opacity-80 hover:underline">Contact</p>
                <p className="opacity-80 hover:underline">Newsletter</p>
                <p className="opacity-80 hover:underline">LinkedIn</p>
            </div>
  

        </div>
    )
}

export default Footer