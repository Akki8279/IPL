import {Outlet,Link} from 'react-router-dom'

function Navbar(){
    return (
        <>
            <div className='flex justify-center bg-black'>
            <div className="flex gap-4 w-full justify-between items-end bg-blue-500 h-20 md:w-[80%] lg:w-[50%]">
                <Link to={'/'}>
                    <h1 className="text-white font-bold px-4 py-2 text-xl cursor-pointer hover:bg-gray-100/50 ">Matches</h1>
                </Link>
                <Link to={'/news'}>
                    <h1 className="text-white font-bold px-4 py-2 text-xl cursor-pointer hover:bg-gray-100/50 ">NEWS</h1>
                </Link>
                <Link to={'/pointstable'}>
                    <h1 className="text-white font-bold px-4 py-2 text-xl cursor-pointer hover:bg-gray-100/50 ">Points Table</h1>
                </Link>
            </div>
            </div>
            <Outlet/>
        </>
    );
}

export default Navbar