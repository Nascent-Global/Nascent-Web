function Hero() {
    return(
        <div className="flex items-center justify-center">
            {/* pen and droplets */}
            <div className="w-[20%]">
                
            </div>
            
            {/* good words */}
            <div className="flex flex-col items-center justify-center right-4 w-[80%]">
                {/* thulo wala words */}
                <div className="text-white text-xl font-semibold">
                    Making Everyone Their Own Sunshine.
                </div>
                
                {/* saano wala words */}
                <div className="text-gray-300 text-xl font-normal">
                    Preserve your energy, boost your productivity, all it takes is one step to win. And Here at Nascent we push you to that limit. keep learning keep growing.
                </div>
            </div>
        </div>
    )
} 
export default Hero;