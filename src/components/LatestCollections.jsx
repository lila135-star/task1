import React from 'react';

const products = [
  { id: 1, name: "Women Round Neck Cotton Top", price: 130, image: "https://forever-ecommerce.vercel.app/assets/p_img1-BTuXznJl.png" },
  { id: 2, name: "Women Round Neck Cotton Top", price: 130, image: "https://forever-ecommerce.vercel.app/assets/p_img1-BTuXznJl.png" },
  { id: 3, name: "Women Round Neck Cotton Top", price: 130, image: "https://forever-ecommerce.vercel.app/assets/p_img1-BTuXznJl.png" },
  { id: 4, name: "Women Round Neck Cotton Top", price: 130, image: "https://forever-ecommerce.vercel.app/assets/p_img1-BTuXznJl.png" },
  { id: 5, name: "Women Round Neck Cotton Top", price: 130, image: "https://forever-ecommerce.vercel.app/assets/p_img1-BTuXznJl.png" },  
  { id: 6, name: "Women Round Neck Cotton Top", price: 130, image: "https://forever-ecommerce.vercel.app/assets/p_img1-BTuXznJl.png" },  
  { id: 7, name: "Women Round Neck Cotton Top", price: 130, image: "https://forever-ecommerce.vercel.app/assets/p_img1-BTuXznJl.png" },
  { id: 8, name: "Women Round Neck Cotton Top", price: 130, image: "https://forever-ecommerce.vercel.app/assets/p_img1-BTuXznJl.png" },
  { id: 9, name: "Women Round Neck Cotton Top", price: 130, image: "https://forever-ecommerce.vercel.app/assets/p_img1-BTuXznJl.png" },
  { id: 10, name: "Women Round Neck Cotton Top", price: 130, image: "https://forever-ecommerce.vercel.app/assets/p_img1-BTuXznJl.png" },


];

const LatestCollections = () => {
  return (
    <div style={{ padding: '80px 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <span style={{ color: '#707070', fontWeight: '300' }}>LATEST</span> COLLECTIONS 
          <span style={{ width: '40px', height: '2px', backgroundColor: '#414141' }}></span>
        </h2>
        <p style={{ maxWidth: '700px', margin: '15px auto', color: '#666', fontSize: '14px' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sint saepe minima fuga.
        </p>
      </div>

      <div style={styles.grid}>
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <div className="product-img-container">
              <img src={item.image} alt={item.name} className="product-img" />
            </div>
            <p style={{ fontSize: '13px', color: '#333' }}>{item.name}</p>
            <p style={{ fontSize: '14px', fontWeight: '500' }}>${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '20px',
  }
};

export default LatestCollections;