import { createContext, useContext, useState, useEffect } from "react";

const ProductContext = createContext(undefined);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem("products");
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
  }, []);

  const addProduct = (product) => {
    const newStock = parseInt(product.stock) || 0;
    const newProduct = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      stock: newStock,
      status: (newStock > 0) ? "Tersedia" : "Terjual", // Set status awal
    };

    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  const updateProduct = (updatedProduct) => {
    const updatedProducts = products.map((p) => {
      if (p.id === updatedProduct.id) {
        const newStock = parseInt(updatedProduct.stock) || 0;
        return {
          ...p,
          ...updatedProduct,
          stock: newStock,
          status: newStock > 0 ? "Tersedia" : "Terjual", // Update status otomatis
        };
      }
      return p;
    });

    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  const deleteProduct = (id) => {
    const updatedProducts = products.filter((p) => p.id !== id);
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  const getProductsByAdmin = (adminId) => products.filter((p) => p.adminId === adminId);

  return (
    <ProductContext.Provider value={{ products, addProduct, deleteProduct, getProductsByAdmin, updateProduct }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
}