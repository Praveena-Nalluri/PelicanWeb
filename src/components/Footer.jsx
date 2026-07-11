import React from 'react';

const Footer = () => {
  return (
    <footer className="text-textOnSecondary h-[38px]">
      <hr className="border-t-1 border-onDisabled" />
      <p className="text-center mt-3 text-sm">&copy; {new Date().getFullYear()} Neudesic, LLC, All Right Reserved | Privacy Policy</p>
    </footer>
  );
};

export default Footer;
