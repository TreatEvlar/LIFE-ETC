import React from 'react'

const Feature = () => {
    return (
        <div className="container mx-auto px-4 py-2 flex justify-between items-center flex-col">
            <div className="mx-auto px-4 py-6 flex justify-center items-center w-full">
                <div className="bg-black h-0.5 w-1/4 sm:w-1/3"></div>
                <h2 className="text-black text-sm sm:text-2xl font-medium px-2 text-center">
                    FEATURED ITEMS
                </h2>
                <div className="bg-black h-0.5 w-1/4 sm:w-1/3"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6">
                <div className="flex flex-col items-center group relative overflow-hidden">
                    <img src='https://static.wixstatic.com/media/ad420a_cc1ab2fcd2854ba68ffd82ce7ab64e05~mv2.jpg/v1/fill/w_383,h_510,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ad420a_cc1ab2fcd2854ba68ffd82ce7ab64e05~mv2.jpg' className='w-90'></img>
                    <div className="absolute bottom-29 left-0 w-full bg-black/60 text-white py-3 text-center text-lg translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                        Quick View
                    </div>
                    <h3 className='text-lg font-medium pt-2'>Lola Pants</h3>
                    <p className='text-gray-600 py-2'>$85.00</p>
                    <button className='border px-18 py-2 md:px-33'>Add to Cart</button>
                </div>
                <div className="flex flex-col items-center group relative overflow-hidden">
                    <img src='https://static.wixstatic.com/media/ad420a_0e0f71fe027f4cc98f3ed9d79687c23a~mv2_d_4560_3648_s_4_2.jpg/v1/fill/w_383,h_510,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ad420a_0e0f71fe027f4cc98f3ed9d79687c23a~mv2_d_4560_3648_s_4_2.jpg' className='w-90'></img>
                    <div className="absolute bottom-29 left-0 w-full bg-black/60 text-white py-3 text-center text-lg translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                        Quick View
                    </div>
                    <h3 className='text-lg font-medium pt-2'>Tote Bag</h3>
                    <p className='text-gray-600 py-2'>$20.00</p>
                    <button className='border px-18 py-2 md:px-33'>Add to Cart</button>
                </div>
                <div className="flex flex-col items-center group relative overflow-hidden">
                    <img src='https://static.wixstatic.com/media/ad420a_b7b7f2159a1a4898802c93c57c29d09c~mv2.jpg/v1/fill/w_383,h_510,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ad420a_b7b7f2159a1a4898802c93c57c29d09c~mv2.jpg' className='w-90'></img>
                    <div className="absolute bottom-29 left-0 w-full bg-black/60 text-white py-3 text-center text-lg translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                        Quick View
                    </div>
                    <h3 className='text-lg font-medium pt-2'>Anna Blouse</h3>
                    <p className='text-gray-600 py-2'>$75.00</p>
                    <button className='border px-18 py-2 md:px-33'>Add to Cart</button>
                </div>
            </div>

            <div className="btn pt-10 pb-20">
                <button className='border px-10 py-2'>Shop All</button>
            </div>

        </div>
    )
}

export default Feature
