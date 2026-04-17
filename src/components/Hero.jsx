import React from 'react';
import heroImg from '../assets/hero.png'; 

const Hero = () => {
  return (
    <div style={styles.heroBorder}>
      <div style={styles.heroLeft}>
        <div style={styles.arrivalLine}>
            <span style={styles.line}></span>
            <p style={{fontWeight: '500'}}>OUR BESTSELLER</p>
        </div>
        <h1 style={styles.title}>Latest Arrivals</h1>
        <div style={styles.shopLine}>
            <p style={{fontWeight: '600'}}>SHOP NOW</p>
            <span style={styles.line}></span>
        </div>
      </div>

      <div style={styles.heroRight}>
        <img src={heroImg} alt="Hero" style={styles.image} />
      </div>
    </div>
  );
};

const styles = {
  heroBorder: {
    display: 'flex',
    border: '1px solid #414141',
    marginTop: '40px',
    alignItems: 'stretch'
  },
  heroLeft: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px'
  },
  arrivalLine: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  shopLine: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer'
  },
  line: {
    width: '40px',
    height: '2px',
    backgroundColor: '#414141'
  },
  title: {
    fontFamily: "'Prata', serif",
    fontSize: 'clamp(32px, 5vw, 48px)',
    color: '#414141',
    margin: '10px 0',
    lineHeight: '1.2'
  },
  heroRight: {
    flex: 1,
    backgroundColor: '#fbd3d3' 
  },
  image: {
    width: '100%',
    display: 'block'
  }
};

export default Hero;