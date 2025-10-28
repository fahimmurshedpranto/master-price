const Navbar = () => {
    return (
        <nav className="bg-blue-950 shadow-lg border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
 
                    <div className="hidden md:block">
                        <ul className="flex  space-x-8">
                            <li> <a className="text-white hover:text-blue-600 font-medium transition duration-300 ease-in-out py-2 px-1 border-b-2 border-transparent hover:border-blue-600"
                                    href="#dashboard">
                                    Dashboard</a></li>
                            <li><a className="text-white hover:text-blue-600 font-medium transition duration-300 ease-in-out py-2 px-1 border-b-2 border-transparent hover:border-blue-600"
                                    href="#master_price">
                                    Master Price</a></li>
                            <li><a className="text-white hover:text-blue-600 font-medium transition duration-300 ease-in-out py-2 px-1 border-b-2 border-transparent hover:border-blue-600"
                                    href="#custom_price">
                                    Custom Price</a></li>
                            <li><a className="text-white hover:text-blue-600 font-medium transition duration-300 ease-in-out py-2 px-1 border-b-2 border-transparent hover:border-blue-600"
                                    href="#calender"> Calendar</a></li>
                            <li><a className="text-white hover:text-blue-600 font-medium transition duration-300 ease-in-out py-2 px-1 border-b-2 border-transparent hover:border-blue-600"
                                    href="#reports">Reports</a></li></ul>
                    </div>

                   
                </div>
            </div>

            

        </nav>
    );
};

export default Navbar;