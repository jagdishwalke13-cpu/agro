/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  ViewType, 
  UserRole, 
  UserSession, 
  ShippingAddress, 
  DeliveryMethod, 
  Order 
} from '../types';
import { PRODUCTS } from '../data/products';

interface AppContextType {
  // Navigation / Views
  currentView: ViewType;
  setView: (view: ViewType) => void;
  selectedProductId: string | null;
  selectProduct: (id: string | null) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;

  // Products
  products: Product[];
  addCustomProductByFarmer: (product: Omit<Product, 'id' | 'reviews' | 'rating' | 'reviewCount'>) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchSuggestions: Product[];

  // Cart & Wishlist
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  showCartDrawer: boolean;
  setShowCartDrawer: (show: boolean) => void;
  
  wishlist: string[]; // List of product IDs
  toggleWishlist: (productId: string) => void;

  // Promo Code
  promoCode: string;
  setPromoCode: (code: string) => void;
  appliedDiscountPercent: number;
  applyPromoError: string | null;
  applyPromoSuccess: string | null;
  handleApplyPromo: (code: string) => void;

  // User Authentication
  userSession: UserSession;
  loginUser: (emailOrMobile: string, role: UserRole, name?: string) => void;
  signupUser: (fullName: string, email: string, mobileNumber: string, role: UserRole) => void;
  logoutUser: () => void;

  // Checkout State
  shippingAddress: ShippingAddress;
  setShippingAddress: (address: ShippingAddress) => void;
  addressErrorMsg: string | null;
  deliveryMethod: DeliveryMethod;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  paymentMethod: 'card' | 'upi' | 'netbanking' | 'cod';
  setPaymentMethod: (method: 'card' | 'upi' | 'netbanking' | 'cod') => void;
  isOrdering: boolean;
  setIsOrdering: (val: boolean) => void;

  // Orders
  ordersHistory: Order[];
  createNewOrder: () => Order | null;
  activeOrder: Order | null;
  setActiveOrder: (order: Order | null) => void;

  // Alerts
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  clearToast: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const defaultAddress: ShippingAddress = {
  fullName: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  zipCode: ''
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // State Initializations
  const [currentView, setView] = useState<ViewType>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState<Product[]>([]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  
  // LocalStorage Persisted States
  const [cart, setCart] = useState<CartItem[]>(() => {
    const local = localStorage.getItem('agrimart_cart');
    return local ? JSON.parse(local) : [];
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const local = localStorage.getItem('agrimart_wishlist');
    return local ? JSON.parse(local) : [];
  });
  const [userSession, setUserSession] = useState<UserSession>(() => {
    const local = localStorage.getItem('agrimart_user');
    return local ? JSON.parse(local) : {
      isLoggedIn: false,
      fullName: '',
      email: '',
      mobileNumber: '',
      role: 'buyer'
    };
  });
  const [ordersHistory, setOrdersHistory] = useState<Order[]>(() => {
    const local = localStorage.getItem('agrimart_orders');
    return local ? JSON.parse(local) : [];
  });

  // Promo Code
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscountPercent, setAppliedDiscountPercent] = useState(0);
  const [applyPromoError, setApplyPromoError] = useState<string | null>(null);
  const [applyPromoSuccess, setApplyPromoSuccess] = useState<string | null>(null);

  // Address and payment details
  const [shippingAddress, setShippingAddressState] = useState<ShippingAddress>(() => {
    const local = localStorage.getItem('agrimart_address');
    return local ? JSON.parse(local) : defaultAddress;
  });
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking' | 'cod'>('card');
  const [isOrdering, setIsOrdering] = useState(false);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [addressErrorMsg, setAddressErrorMsg] = useState<string | null>(null);

  // Universal Toasts
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
  };
  const clearToast = () => setToast(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('agrimart_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('agrimart_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('agrimart_user', JSON.stringify(userSession));
  }, [userSession]);

  useEffect(() => {
    localStorage.setItem('agrimart_orders', JSON.stringify(ordersHistory));
  }, [ordersHistory]);

  const setShippingAddress = (addr: ShippingAddress) => {
    setShippingAddressState(addr);
    localStorage.setItem('agrimart_address', JSON.stringify(addr));
  };

  // Search Suggestions Engine
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchSuggestions(filtered.slice(0, 5));
    } else {
      setSearchSuggestions([]);
    }
  }, [searchQuery, products]);

  const selectProduct = (id: string | null) => {
    setSelectedProductId(id);
    if (id) {
      setView('product-details');
    }
  };

  // Farmer Role custom product addition
  const addCustomProductByFarmer = (newProd: Omit<Product, 'id' | 'reviews' | 'rating' | 'reviewCount'>) => {
    const fullProd: Product = {
      ...newProd,
      id: `f_prod_${Date.now()}`,
      rating: 5.0,
      reviewCount: 0,
      reviews: []
    };
    setProducts(prev => [fullProd, ...prev]);
    showToast(`Successfully listed your crop "${newProd.name}" under AgriMart!`, 'success');
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        showToast(`Updated quantity of ${product.name} in your cart`, 'info');
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      showToast(`Added ${product.name} to your Agri-Cart`, 'success');
      return [...prev, { product, quantity }];
    });
    setShowCartDrawer(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const node = prev.find(i => i.product.id === productId);
      if (node) {
        showToast(`Removed "${node.product.name}" from your cart`, 'info');
      }
      return prev.filter(item => item.product.id !== productId);
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => 
      prev.map(item => 
        item.product.id === productId 
          ? { ...item, quantity } 
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist actions
  const toggleWishlist = (productId: string) => {
    const isContained = wishlist.includes(productId);
    const prodName = products.find(p => p.id === productId)?.name || 'Product';
    if (isContained) {
      setWishlist(prev => prev.filter(id => id !== productId));
      showToast(`Removed "${prodName}" from Wishlist`, 'info');
    } else {
      setWishlist(prev => [...prev, productId]);
      showToast(`Added "${prodName}" to Wishlist!`, 'success');
    }
  };

  // Promo Code handling
  const handleApplyPromo = (code: string) => {
    setPromoCode(code);
    const cleaned = code.trim().toUpperCase();
    if (cleaned === 'AGRI40') {
      setAppliedDiscountPercent(40);
      setApplyPromoSuccess('Offer Applied! You got 40% OFF discount.');
      setApplyPromoError(null);
      showToast('Offer AGRI40 applied successfully! 40% OFF', 'success');
    } else if (cleaned === 'ORGANIC10') {
      setAppliedDiscountPercent(10);
      setApplyPromoSuccess('Organic Offer Applied! You got 10% OFF discount.');
      setApplyPromoError(null);
      showToast('Offer ORGANIC10 applied successfully! 10% OFF', 'success');
    } else if (cleaned.length === 0) {
      setAppliedDiscountPercent(0);
      setApplyPromoError(null);
      setApplyPromoSuccess(null);
    } else {
      setAppliedDiscountPercent(0);
      setApplyPromoError('Invalid promo code. Try AGRI40 or ORGANIC10.');
      setApplyPromoSuccess(null);
      showToast('Invalid promo code entered.', 'error');
    }
  };

  // User Auth Simulation
  const loginUser = (emailOrMobile: string, role: UserRole, name?: string) => {
    const preName = emailOrMobile.split('@')[0];
    const computedName = name || preName.charAt(0).toUpperCase() + preName.slice(1) || 'Agri Member';
    setUserSession({
      isLoggedIn: true,
      fullName: computedName,
      email: emailOrMobile.includes('@') ? emailOrMobile : `${emailOrMobile}@agrishield.com`,
      mobileNumber: !emailOrMobile.includes('@') ? emailOrMobile : '+91 98765 43210',
      role
    });
    showToast(`Welcome back, ${computedName}! Role: ${role === 'farmer' ? 'Farmer/Seller' : 'Buyer'}`, 'info');
    setView('home');
  };

  const signupUser = (fullName: string, email: string, mobileNumber: string, role: UserRole) => {
    setUserSession({
      isLoggedIn: true,
      fullName,
      email,
      mobileNumber,
      role
    });
    showToast(`Account created successfully! Welcome, ${fullName}`, 'success');
    setView('home');
  };

  const logoutUser = () => {
    setUserSession({
      isLoggedIn: false,
      fullName: '',
      email: '',
      mobileNumber: '',
      role: 'buyer'
    });
    setView('home');
    setWishlist([]);
    showToast('Logged out successfully.', 'info');
  };

  // Checkout flow order formulation
  const createNewOrder = (): Order | null => {
    // Basic validations
    if (!shippingAddress.fullName || !shippingAddress.addressLine1 || !shippingAddress.city || !shippingAddress.zipCode) {
      setAddressErrorMsg('Please fill in Name, Address, City and ZIP code details.');
      showToast('Please verify your shipping details', 'error');
      return null;
    }
    setAddressErrorMsg(null);

    // Calculation math
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const discount = Math.round(subtotal * (appliedDiscountPercent / 100));
    const tax = Math.round((subtotal - discount) * 0.05); // 5% generic crop tax/GST
    const shipping = deliveryMethod === 'express' ? 150 : subtotal - discount > 1000 ? 0 : 50;
    const total = subtotal - discount + tax + shipping;

    const formattedOrder: Order = {
      id: `AGRI-OD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      subtotal,
      tax,
      shipping,
      discount,
      total,
      address: { ...shippingAddress },
      deliveryMethod,
      paymentMethod,
      status: 'ordered'
    };

    setOrdersHistory(prev => [formattedOrder, ...prev]);
    setActiveOrder(formattedOrder);
    clearCart();
    setPromoCode('');
    setAppliedDiscountPercent(0);
    setApplyPromoSuccess(null);
    setView('success');
    return formattedOrder;
  };

  return (
    <AppContext.Provider value={{
      currentView,
      setView,
      selectedProductId,
      selectProduct,
      selectedCategory,
      setSelectedCategory,
      products,
      addCustomProductByFarmer,
      searchQuery,
      setSearchQuery,
      searchSuggestions,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      showCartDrawer,
      setShowCartDrawer,
      wishlist,
      toggleWishlist,
      promoCode,
      setPromoCode,
      appliedDiscountPercent,
      applyPromoError,
      applyPromoSuccess,
      handleApplyPromo,
      userSession,
      loginUser,
      signupUser,
      logoutUser,
      shippingAddress,
      setShippingAddress,
      addressErrorMsg,
      deliveryMethod,
      setDeliveryMethod,
      paymentMethod,
      setPaymentMethod,
      isOrdering,
      setIsOrdering,
      ordersHistory,
      createNewOrder,
      activeOrder,
      setActiveOrder,
      toast,
      showToast,
      clearToast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside an AppProvider');
  }
  return context;
};
