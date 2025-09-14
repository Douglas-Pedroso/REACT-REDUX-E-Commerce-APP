import React from 'react';
import './ProductList.css'; 
import { useDispatch, useSelector } from 'react-redux';
import { addItemToCart } from './CartSlice';// Ação para adicionar produto ao carrinho

const ProductList = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.cartItems); // Obter itens do carrinho globalmente

  const products = [
    { id: 1, name: 'Produto A', price: 60 },
    { id: 2, name: 'Produto B', price: 75 },
    { id: 3, name: 'Produto C', price: 30 },
  ];

  const handleAddToCart = product => {
    dispatch(addItemToCart(product));// Adicionar produto ao carrinho
  };

  return (
    <div className="product-list">
      <h2 className="product-list-title">Produtos</h2>
      <ul className="product-list-items">
        {products.map(product => (
            <li key={product.id} className="product-list-item">
            <span>{product.name} - R${product.price}</span>
            <button
                className={`add-to-cart-btn ${cartItems.some(item => item.id === product.id) ? 'disabled' : ''}`}
                onClick={() => handleAddToCart(product)}
                disabled={cartItems.some(item => item.id === product.id)} // Desabilitar se já estiver no carrinho
              >
                {cartItems.some(item => item.id === product.id) ? 'Adicionado' : 'Adicionar ao Carrinho'}
            </button>
            </li>
        ))}

      </ul>
    </div>
  );
};

export default ProductList;