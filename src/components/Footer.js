import React from 'react';

function Footer() {
  const handleHomeClick = () => {
    console.log("Home clicked"); // Or navigate programmatically if necessary
  };
  
  const handlePrivacyPolicyClick = () => {
    console.log("Privacy Policy clicked");
  };
  
  const handleContactClick = () => {
    console.log("Contact clicked");
  };

  return (
    <footer className="bg-dark py-4 text-center text-light">
      <p className="mb-2">© 2023 Reader's Refuge. All Rights Reserved.</p>
      <button onClick={handleHomeClick} className="btn btn-link text-light me-3">Home</button>
      <button onClick={handlePrivacyPolicyClick} className="btn btn-link text-light me-3">Privacy Policy</button>
      <button onClick={handleContactClick} className="btn btn-link text-light">Contact</button>
    </footer>
  );
}

export default Footer;
