import type { FC } from "react";

const Footer: FC = () => {
  return (
 <footer className="w-full bg-linear-to-r from-[#1E3A5F] via-[#6A3D84] to-[#233B5E] py-24 px-8 md:px-24 text-white">
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between md:items-start gap-14 md:gap-20">

    {/* logo and description */}
    <div className="w-fit max-w-sm space-y-10 flex flex-col">
      <div className=" flex items-baseline justify-items-start ml-0">
        <img src="/nascent-light-logo.svg" alt="nascent-logo" className="h-14" />
        <span className="tracking-[0.4em] text-sm font-light">ASCENT</span>
      </div>
      <p className="text-[1em] leading-7 opacity-80">
        We are a collaboration of students working to make life easier for
        students. <br />
        By the student, For the student.
      </p>
        {/* Socials */}
      <div className="flex items-center gap-3">
        <a  className="w-9 h-9 flex items-center justify-center bg-white/15 rounded-full backdrop-blur-md hover:bg-white/25 transition">
          <img src="/logo-white.png" alt="" className="h-4" />
        </a>
        <a className="w-9 h-9 flex items-center justify-center bg-white/15 rounded-full backdrop-blur-md hover:bg-white/25 transition">
          <img src="/InBug-White.png" alt="" className="h-4" />
        </a>
        <a className="w-9 h-9 flex items-center justify-center bg-white/15 rounded-full backdrop-blur-md hover:bg-white/25 transition">
          <img src="/Discord-Symbol-White.png" alt="" className="h-4" />
        </a>
      </div>
    </div>HC vidya Balan messages. 

    {/* links */}
    <div>
      <h3 className="font-semibold text-lg mb-5">Links</h3>
      <ul className="space-y-3 text-[15px] opacity-80">
        <li><a className="hover:opacity-100">Projects</a></li>
        <li><a className="hover:opacity-100">Resources</a></li>
        <li><a className="hover:opacity-100">About Us</a></li>
      </ul>
    </div>

    {/* Contacts and collab*/}
    <div>
      <h3 className="font-semibold text-lg mb-5">Work with Us</h3>
      <ul className="space-y-3 text-[15px] opacity-80">
        <li><a className="hover:opacity-100">Contact Us</a></li>
        <li><a className="hover:opacity-100">Join Us</a></li>
      </ul>
    </div>

  </div>
</footer>

  );
};

export default Footer;
