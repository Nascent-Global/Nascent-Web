import { type FC, useState } from "react";
import { Search, Menu, X } from "lucide-react";

const Navigation: FC = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  return (
    <>
      {/*  navigation bar */}
      <nav className="w-full bg-[#082032] text-white py-4 px-10 flex items-center  top-0 left-0 z-50 shadow-md">

        {/* logo */}
        <div className="flex items-center mr-14">
          <img src="/nascent-light-logo.svg" alt="nascent-logo" className="h-14" />
          <span className="tracking-widest mt-6 text-sm">ASCENT</span>
        </div>

        {/*  links */}
        <ul className="hidden md:flex items-center gap-10 text-sm grow">
          <li className="cursor-pointer text-[#f2f2f2] hover:text-gray-400">Home</li>
          <li className="cursor-pointer text-[#f2f2f2] hover:text-gray-400">Our Services</li>
          <li className="cursor-pointer text-[#f2f2f2] hover:text-gray-400">Our Clients</li>
        </ul>

        <div className="flex items-center gap-5 ml-auto">

          {/* search  */}
          <div className="relative flex items-center">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search…"
              className={`absolute right-8 bg-white/20 text-white placeholder-white/60 px-3 py-1 rounded-md outline-none transition-all duration-300
              ${showSearch ? "w-50 opacity-100 scale-100" : "w-0 opacity-0 scale-90"}`}
            />

            {/* clear the search text at once */}
            {showSearch && searchValue && (
              <X
                size={16}
                className="absolute right-10 cursor-pointer text-white/70 hover:text-white transition"
                onClick={() => setSearchValue("")}
              />
            )}

            {/* search button */}
            <Search
              size={18}
              className="cursor-pointer text-[#f2f2f2] hover:text-gray-400 z-10"
              onClick={() => setShowSearch(!showSearch)}
            />
          </div>

          {/* hamburger menu */}
          <button className="md:hidden" onClick={() => setOpenMenu(!openMenu)}>
            {openMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* responsive menu */}
      {openMenu && (
        <div className=" top-[72px] left-0 w-full bg-[#082032] py-5 px-10 flex flex-col gap-4 md:hidden z-40 animate-slideDown">
          <a className="text-[#f2f2f2] hover:text-gray-400 cursor-pointer">Home</a>
          <a className="text-[#f2f2f2] hover:text-gray-400 cursor-pointer">Our Services</a>
          <a className="text-[#f2f2f2] hover:text-gray-400 cursor-pointer">Our Clients</a>
        </div>
      )}
    </>
  );
};

export default Navigation;
