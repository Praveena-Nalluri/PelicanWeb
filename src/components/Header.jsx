import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell } from '@fortawesome/free-solid-svg-icons';
import circleIcon from '../../src/assets/svg/Eo_circle_purple_letter-j.svg.png';



const Header = () => {
  return (
    <header className="flex justify-between items-center p-1 shadow-md bg-textOnPrimaryWhite h-[60px]">
      {/* Left Section: Project Name */}
      <div className="flex items-center mx-6">
        <img  src="/pelican_logo.svg" className = "h-7" alt="Logo" />
      </div>

      {/* Right Section: Notification Icon and User Details */}
      <div className="flex items-center">
        {/* Notification Icon */}
        {/* <div className="mr-4">
          <FontAwesomeIcon icon={faBell} className="text-xl hover:text-yellow-400 cursor-pointer" />
        </div> */}

        {/* User Details */}
       
       
        <img src={circleIcon} alt="User" className="w-8 h-8 rounded-full " />
          <div className='mx-2'>
            <div className="text-sm font-semibold">James Gordon</div>
            <div className="text-xs">Tester</div>
          </div>
        
      </div>
    </header>
  );
};

export default Header;