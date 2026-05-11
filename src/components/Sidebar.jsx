
import React from 'react'
import { Sparkle } from 'lucide-react'
const Sidebar = () => {
    return (
       <div>
       
         <div className='fixed inset-y-0 left-0 z-50 w-80 bg-white/10 backdrop-blur-2xl 
    border-r border-white/20 transform transition-all duration-500 ease-out 2xl:translate-x-0
    2xl:static 2xl:inset-0'>
            <div className='flex items-center justify-between h-20 px-8 border-b border-white/20'>
                <div className='flex items-center space-x-4'>
                    <div className='realtive'>
                        <div className='w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl
                    flex items-center justify-center shadow-2xl'>
                            <Sparkle className='h-7 w-7 text-white'/>
                        </div>
                    </div>
                </div>
            </div>
            <div >
                <h1 className='text-2xl font-bold bg-gradient-to-r from-white to-white/80 bg-click-text text-transparent'>
                    Nexsus FLow
                </h1>
            </div>
       </div>
       </div>
    )
}

export default Sidebar