import React from 'react';

const Navbar = () => {
  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>
        FOREVER<span style={{color:'#ff4d4d'}}>.</span>
      </div>
      
      <ul style={styles.navLinks}>
        <li>HOME</li>
        <li>COLLECTION</li>
        <li>ABOUT</li>
        <li>CONTACT</li>
      </ul>

      <div style={styles.icons}>
        <span>🔍</span>
        <span>👤</span>
        <div style={styles.cartIcon}>
          🛍️
          <span style={styles.badge}>0</span>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center', 
    padding: '20px 0',
    borderBottom: '1px solid #eaeaae',
    fontSize: '14px',
    fontWeight: '500'
  },
  logo: {
    fontSize: '24px',
    fontWeight: '600',
    letterSpacing: '2px'
  },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '20px',
    cursor: 'pointer'
  },
  icons: {
    display: 'flex',
    gap: '20px',
    fontSize: '18px',
    cursor: 'pointer'
  },
  cartIcon: {
    position: 'relative'
  },
  badge: {
    position: 'absolute',
    right: '-8px',
    bottom: '-2px',
    background: 'black',
    color: 'white',
    fontSize: '8px',
    width: '14px',
    height: '14px',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  }
};

export default Navbar;