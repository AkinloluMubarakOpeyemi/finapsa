import React from 'react';

const Logo: React.FC = () => {
  const [imageUnavailable, setImageUnavailable] = React.useState(false);

  if (imageUnavailable) {
    return <span className="logo-placeholder">School logo</span>;
  }

  return (
    <img
      src="/images/school-logo.png"
      alt="School logo"
      width={40}
      height={40}
      onError={() => setImageUnavailable(true)}
    />
  );
};

export default Logo;
