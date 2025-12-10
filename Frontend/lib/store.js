import { apiService } from './api';
import generateInvoice from '../components/Invoice';

// Payment functions
export async function createPaymentOrder({ amount, name, email, phone, message, fundraiserSlug, isAnonymous = false }) {
  try {
    const response = await apiService.payments.createOrder({
      fundraiserSlug,
      amount: Number(amount || 0),
      name,
      email,
      phone,
      message,
      isAnonymous
    });
    return response.data;
  } catch (error) {
    console.error('Error creating payment order:', error);
    throw new Error(error.response?.data?.message || 'Failed to create payment order');
  }
}

export async function verifyPayment({ razorpay_order_id, razorpay_payment_id, razorpay_signature, donationId }) {
  try {
    const response = await apiService.payments.verifyPayment({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      donationId
    });
    return response.data;
  } catch (error) {
    console.error('Error verifying payment:', error);
    throw new Error(error.response?.data?.message || 'Payment verification failed');
  }
}

export function generateDonationInvoice(donationData) {
  const invoiceData = {
    invoiceNumber: donationData.razorpayPaymentId || `INV-${Date.now()}`,
    date: new Date().toLocaleDateString(),
    donorName: donationData.name,
    donorEmail: donationData.email,
    donorPhone: donationData.phone || '',
    fundraiserName: donationData.fundraiserName || 'Temple Fundraiser',
    amount: donationData.amount,
    paymentId: donationData.razorpayPaymentId || 'N/A',
    message: donationData.message || ''
  };
  
  generateInvoice(invoiceData);
}

// Fundraiser functions
export async function createFundraiser({ name, email, phone, goal, image }) {
  try {
    const response = await apiService.fundraisers.create({
      name,
      email,
      phone,
      goal: Number(goal || 0),
      image
    });
    return response.data.fundraiser;
  } catch (error) {
    console.error('Error creating fundraiser:', error);
    throw new Error(error.response?.data?.message || 'Failed to create fundraiser');
  }
}

export async function getFundraiserBySlug(slug) {
  try {
    const response = await apiService.fundraisers.getBySlug(slug);
    return response.data.fundraiser;
  } catch (error) {
    console.error('Error fetching fundraiser:', error);
    return null;
  }
}

export async function getFundraiserByToken(token) {
  try {
    // Note: Backend doesn't have token-based lookup, using slug instead
    // This function might need adjustment based on your needs
    const response = await apiService.fundraisers.getAll({ search: token });
    const fundraisers = response.data.fundraisers;
    return fundraisers.find(f => f.token === token) || null;
  } catch (error) {
    console.error('Error fetching fundraiser by token:', error);
    return null;
  }
}

export async function listFundraisers(params = {}) {
  try {
    const response = await apiService.fundraisers.getAll(params);
    return response.data.fundraisers;
  } catch (error) {
    console.error('Error fetching fundraisers:', error);
    return [];
  }
}

export async function getFundraiserStats(slug) {
  try {
    const response = await apiService.fundraisers.getStats(slug);
    return response.data.stats;
  } catch (error) {
    console.error('Error fetching fundraiser stats:', error);
    return null;
  }
}

// Donation functions
export async function createDonation({ amount, name, email, phone, message, fundraiserSlug, isAnonymous = false }) {
  try {
    const response = await apiService.donations.create({
      fundraiserSlug,
      amount: Number(amount || 0),
      name,
      email,
      phone,
      message,
      isAnonymous
    });
    return response.data.donation;
  } catch (error) {
    console.error('Error creating donation:', error);
    throw new Error(error.response?.data?.message || 'Failed to create donation');
  }
}

export async function listDonationsForFundraiser(slug, params = {}) {
  try {
    const response = await apiService.donations.getForFundraiser(slug, params);
    return {
      donations: response.data.donations,
      stats: response.data.stats,
      pagination: {
        page: response.data.page,
        pages: response.data.pages,
        total: response.data.total
      }
    };
  } catch (error) {
    console.error('Error fetching donations:', error);
    return { donations: [], stats: null, pagination: null };
  }
}

// Auth functions
export async function loginUser(email, password, isAdmin = false) {
  try {
    const response = isAdmin 
      ? await apiService.auth.loginAdmin({ email, password })
      : await apiService.auth.loginFundraiser({ email, password });
    
    const { token, user } = response.data;
    
    // Store token and user info
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    }
    
    return { token, user };
  } catch (error) {
    console.error('Error logging in:', error);
    throw new Error(error.response?.data?.message || 'Login failed');
  }
}

export async function registerUser(userData, isAdmin = false) {
  try {
    const response = isAdmin
      ? await apiService.auth.registerAdmin(userData)
      : await apiService.auth.registerFundraiser(userData);
    
    const { token, user } = response.data;
    
    // Store token and user info
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    }
    
    return { token, user };
  } catch (error) {
    console.error('Error registering:', error);
    throw new Error(error.response?.data?.message || 'Registration failed');
  }
}

export function logoutUser() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}

export function getCurrentUser() {
  if (typeof window !== 'undefined') {
    try {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error parsing user data:', error);
      return null;
    }
  }
  return null;
}

export function isAuthenticated() {
  if (typeof window !== 'undefined') {
    return !!localStorage.getItem('token');
  }
  return false;
}
