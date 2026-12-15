import { useState } from "react";

const ShoppingCart = () => {

    const [products, setProducts] = useState([]);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');

    const handleAddProduct = (e) => {
        e.preventDefault();
        if (!name.trim() || !price || Number(price) <= 0) return;

        const newProduct = {
            id: Date.now(),
            name: name.trim(),
            price: parseFloat(price),
            quantity: 1,
        };

        setProducts([...products, newProduct]);
        setName('');
        setPrice('');
    };

    const updateQuantity = (id, amount)=> {
        setProducts(
            products.map((product) => {
                if (product.id === id) {
                    const newQuintity = product.quantity + amount;
                    return {
                        ...product, 
                        quantity: newQuintity < 1 ? 1 : newQuintity,
                    };
                }
                return product;
            })
        );
    };

    const removeProduct = (id) =>{
        setProducts(products.filter((product) => product.id !== id))
    };

    const totalPrice = products.reduce(
        (total, product) => total + product.price * product.quantity, 0
    );

    return (
        <div>
            <h2>Shopping Cart</h2>
            <form onSubmit={handleAddProduct}>
                <input 
                type="text"
                placeholder="product name"
                value={name}
                onChange={(e) => setName(e.target.value)}
               />

               <input 
               type="number" 
               placeholder="price"
               step="0.01"
               min="0.01"
               value={price}
               onChange={(e) => setPrice(e.target.value)}
               />

               <button type="submit">Add to Cart</button>
               </form>

            {products.length === 0 ? (
            <p>Your cart is empty.</p>
            ) : (
           <ul>
            {products.map((product) => (
             <li key={product.id}>
              <span>
                {product.name} - ${product.price.toFixed(2)} x {product.quantity}
              </span>
              <button
                onClick={() => updateQuantity(product.id, -1)}
                disabled={product.quantity <= 1}
              >
                -
              </button>
              <button onClick={() => updateQuantity(product.id, 1)}>+</button>
               <button onClick={() => removeProduct(product.id)}>Remove</button>
             </li>
          ))}
            
         </ul>
      )}
      

      <h3>Total Price: ${totalPrice.toFixed(2)}</h3>

               
        </div>
    );
};

export default ShoppingCart;
