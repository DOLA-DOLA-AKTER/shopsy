import React from 'react'
import Img1 from "../../assets/shirt/shirt.png"
import Img2 from "../../assets/shirt/shirt2.png"
import Img3 from "../../assets/shirt/shirt3.png"
import { FaStar } from "react-icons/fa6";

const ProductsData = [
    {
        id:1,
        img:Img1,
        title:"Casual Wear",
        description:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci ea delectus amet accusamus dolores aperiam.",
    },
    {
        id:2,
        img:Img2,
        title:"Printed shirt",
        description:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci ea delectus amet accusamus dolores aperiam.",
    },
    {
        id:3,
        img:Img3,
        title:"Women shirt",
        description:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci ea delectus amet accusamus dolores aperiam.",
    },
];

const TopProducts = ( {handleOrderPopup} ) => {
  return (
    <div>
        <div
        data-aos="fade-up"
        className='max-w-[1170px] m-auto'>
            {/* Header Section */}
            <div className='text-left mb-30'>
                <p className='text-sm text-amber-400 '>Top Rated Products for you</p>
                <h1 className='text-3xl font-bold'>Best Products</h1>
                <p className='text-xs text-gray-400'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci ea delectus amet accusamus dolores aperiam.
                </p>
            </div>
            {/* Body section */}
            <div 
            className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center'>
                {ProductsData.map((data) => (
                    <div 
                    data-aos="zoom-in"
                    className='rounded-2xl bg-white hover:bg-black/80 hover:text-white relative shadow-xl duration-high group max-w-[300px]'>
                        {/* image section */}
                        <div className='h-[100px]'>
                            <img src={data.img} alt="" 
                            className='max-w-[140px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md'/>
                        </div>
                        {/* details section */}
                        <div className='p-4 text-center'>
                        {/* start rating */}
                            <div className='w-full flex items-center justify-center gap-1'>
                                <FaStar className='text-yellow-500' />
                                <FaStar className='text-yellow-500' />
                                <FaStar className='text-yellow-500' />
                                <FaStar className='text-yellow-500' />
                            </div>
                            <h1 className='text-xl font-bold '> {data.title} </h1>
                            <p className='text-gray-500 group-hover:text-white duration-300
                            text-sm line-clamp-2'> {data.description} </p>
                            <button className='bg-amber-400 hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-amber-400'
                            onClick={handleOrderPopup}
                            >
                                Order Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default TopProducts
