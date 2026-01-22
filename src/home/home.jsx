import Footer from "../footer/footer"
import Header from "../header/header"

function Home(){
    return(
        <div className="container">

            <Header/>

            {/* future section  */}
            
            <section className="min-h-[60vh] mt-15 pl-[6%]">
                <h2 className="text-center text-Blue-900 font-medium text-2xl max-sm:mb-6">Designed for the future</h2>
                <div className="flex items-center gap-6 max-sm:flex-col-reverse">
                    <div className="w-200 max-sm:w-full max-sm:text-center">
                        <h3 className="text-Blue-900 font-medium mb-3 max-sm:text-3xl">Introducing an extensible editor</h3>
                        <p className="text-Gray-600 mb-6">Blogr features an exceedingly intuitive interface which lets you focus on one thing: creating content. The editor supports management of multiple blogs and allows easy manipulation of embeds such as images, videos, and Markdown. Extensibility with plugins and themes provide easy ways to add functionality or change the looks of a blog.</p>

                        <h3 className="text-Blue-900 font-medium mb-3 max-sm:text-3xl">Robust content management</h3>
                        <p className="text-Gray-600 max-sm:mb-5">Flexible content management enables users to easily move through posts. Increase the usability of your blog by adding customized categories, sections, format, or flow. With this functionality, you’re in full control.</p>
                    </div>
                    <div>
                        <img src="assets/images/illustration-editor-desktop.svg" alt="" className="max-sm:hidden" />

                        <img src="/assets/images/illustration-laptop-mobile.svg" alt="" className="hidden max-sm:block" />
                    </div>
                </div>
            </section>

            {/* infrastructure section  */}

            <section className="px-[6%] bg-[linear-gradient(to_right,hsl(237,23%,31%,.9),hsl(237,17%,21%,.9)),url('/assets/images/bg-pattern-circles.svg')] bg-no-repeat bg-left max-h-[85vh] rounded-bl-[200px] rounded-tr-[200px] max-sm:rounded-tr-[60px] max-sm:rounded-bl-[60px] max-sm:min-h-full max-sm:pb-15">
                <div className="flex items-center gap-6 max-sm:flex-col">
                    <div >
                        <img 
                        src="assets/images/illustration-phones.svg" 
                        alt="" />
                    </div>
                    <div className="w-125 max-sm:w-full max-sm:text-center">
                        <h3 className="text-2xl text-White mb-3 max-sm:text-center"> State of the Art Infrastructure</h3>
                        <p className="text-white opacity-80">With reliability and speed in mind, worldwide data centers provide the backbone for ultra-fast connectivity. This ensures your site will load instantly, no matter where your readers are, keeping your site competitive.</p>
                    </div>
                </div>
            </section>

            {/* simple section */}

            <section className="flex items-center pr-[6%] pt-10 max-sm:flex-col max-sm:pl-[6%] max-sm:gap-5">
                <div>
                    <img src="/assets/images/illustration-laptop-desktop.svg" alt="" className="max-sm:hidden"/>
                    <img src="/assets/images/illustration-laptop-mobile.svg" alt="" className="hidden max-sm:block"/>
                </div>
                <div className="w-200 max-sm:w-full max-sm:text-center">
                    <h3 className="text-Blue-900 font-medium mb-3 max-sm:text-2xl">Free, open, simple</h3>
                    <p className="text-Gray-600 mb-6">Blogr is a free and open source application backed by a large community of helpful developers. It supports features such as code syntax highlighting, RSS feeds, social media integration, third-party commenting tools, and works seamlessly with Google Analytics. The architecture is clean and is relatively easy to learn.</p>

                    <h3 className="text-Blue-900 font-medium mb-3 max-sm:text-2xl">Powerful tooling</h3>
                    <p className="text-Gray-600">Batteries included. We built a simple and straightforward CLI tool that makes customization and deployment a breeze, but capable of producing even the most complicated sites.</p>
                </div>
            </section>
          
          <Footer/>

        </div>
    )
}

export default Home