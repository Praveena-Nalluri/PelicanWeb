import React from 'react'
import { faHome, faCog } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate,useLocation } from 'react-router-dom';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const isActive = location.pathname === '/';
    const handleHomeClick = () => {
        navigate('/');
    };
    const handleConfigClick = () => {
        navigate('/workflows');
    };

    return (
        <aside className=" bg-sibebarBg w-[72px] h-screen flex flex-col justify-between overflow-hidden">
            <div className="mt-4 flex flex-col items-center">
                <div className={`flex flex-col items-center ${isActive ? 'bg-#141D41' : 'bg-sibebarBg'} rounded-sm w-8 h-7`}>
                    <FontAwesomeIcon icon={faHome} className="mt-1 text-gray-100 border-gray-100 cursor-pointer" onClick={handleHomeClick} />
                </div>
                <div className="flex flex-col items-center mt-4">
                    <FontAwesomeIcon icon={faCog} className="text-gray-100 cursor-pointer hover:text-blue-400" onClick={handleConfigClick}/>
                </div>
            </div>
            <div>
            <img  src="/neudesic_logo.svg" className = "h-[40px] w-[52px] mb-4 ml-2" alt="Logo" />
            </div>
        </aside>
    );
};

export default Sidebar