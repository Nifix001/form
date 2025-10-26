'use client';

import { useState, FormEvent, ChangeEvent } from 'react';

interface FormData {
  name: string;
  phoneNumber: string;
  emailAddress: string;
  bankAccount: string;
  businessName: string;
  businessLocation: string;
  businessSector: string;
}

interface FormErrors {
  name?: string;
  phoneNumber?: string;
  emailAddress?: string;
  bankAccount?: string;
  businessName?: string;
  businessLocation?: string;
  businessSector?: string;
}

type StatusType = 'idle' | 'submitting' | 'success' | 'error';

export default function Home() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phoneNumber: '',
    emailAddress: '',
    bankAccount: '',
    businessName: '',
    businessLocation: '',
    businessSector: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<StatusType>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  // Dropdown options
  const yesNoOptions = ['Yes', 'No'];
  const sectorOptions = [
    'Agriculture',
    'Technology',
    'Healthcare',
    'Education',
    'Retail',
    'Manufacturing',
    'Services',
    'Finance',
    'Real Estate',
    'Other'
  ];

  const locationOptions = [
    'Lagos',
    'Abuja',
    'Port Harcourt',
    'Kano',
    'Ibadan',
    'Kaduna',
    'Enugu',
    'Other'
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }

    if (!formData.emailAddress.trim()) {
      newErrors.emailAddress = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailAddress)) {
      newErrors.emailAddress = 'Invalid email format';
    }

    if (!formData.bankAccount) {
      newErrors.bankAccount = 'This field is required';
    }

    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business name is required';
    }

    if (!formData.businessLocation) {
      newErrors.businessLocation = 'Business location is required';
    }

    if (!formData.businessSector) {
      newErrors.businessSector = 'Business sector is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          phoneNumber: '',
          emailAddress: '',
          bankAccount: '',
          businessName: '',
          businessLocation: '',
          businessSector: ''
        });
        
        setShowSuccessModal(true);
        setTimeout(() => {
          setStatus('idle');
          setShowSuccessModal(false);
        }, 5000);
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      setErrorMessage('Network error. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 py-12">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl w-full">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Business Application</h2>
          <p className="text-gray-600">Please fill out all required fields to submit your application.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 border dark:text-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter your full name"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className={`w-full px-4 py-3 border dark:text-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition ${
                errors.phoneNumber ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter phone number"
            />
            {errors.phoneNumber && (
              <p className="mt-1 text-sm text-red-600">{errors.phoneNumber}</p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label htmlFor="emailAddress" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="emailAddress"
              name="emailAddress"
              value={formData.emailAddress}
              onChange={handleChange}
              className={`w-full px-4 py-3 border dark:text-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition ${
                errors.emailAddress ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter email address"
            />
            {errors.emailAddress && (
              <p className="mt-1 text-sm text-red-600">{errors.emailAddress}</p>
            )}
          </div>

          {/* Bank Account */}
          <div>
            <label htmlFor="bankAccount" className="block text-sm font-medium text-gray-700 mb-2">
              Do you have a Bank account? <span className="text-red-500">*</span>
            </label>
            <select
              id="bankAccount"
              name="bankAccount"
              value={formData.bankAccount}
              onChange={handleChange}
              className={`w-full px-4 py-3 border dark:text-gray-700 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition appearance-none bg-white ${
                errors.bankAccount ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select</option>
              {yesNoOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errors.bankAccount && (
              <p className="mt-1 text-sm text-red-600">{errors.bankAccount}</p>
            )}
          </div>

          {/* Business Name */}
          <div>
            <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-2">
              Business Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="businessName"
              name="businessName"
              value={formData.businessName}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg dark:text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition ${
                errors.businessName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter business name"
            />
            {errors.businessName && (
              <p className="mt-1 text-sm text-red-600">{errors.businessName}</p>
            )}
          </div>

          {/* Business Location */}
          <div>
            <label htmlFor="businessLocation" className="block text-sm font-medium text-gray-700 mb-2">
              Business Location <span className="text-red-500">*</span>
            </label>
            <select
              id="businessLocation"
              name="businessLocation"
              value={formData.businessLocation}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg dark:text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition appearance-none bg-white ${
                errors.businessLocation ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select</option>
              {locationOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errors.businessLocation && (
              <p className="mt-1 text-sm text-red-600">{errors.businessLocation}</p>
            )}
          </div>

          {/* Business Sector */}
          <div>
            <label htmlFor="businessSector" className="block text-sm font-medium text-gray-700 mb-2">
              What sector does your business operate in? <span className="text-red-500">*</span>
            </label>
            <select
              id="businessSector"
              name="businessSector"
              value={formData.businessSector}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg dark:text-gray-700 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition appearance-none bg-white ${
                errors.businessSector ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select</option>
              {sectorOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errors.businessSector && (
              <p className="mt-1 text-sm text-red-600">{errors.businessSector}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full bg-red-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors disabled:bg-red-400 disabled:cursor-not-allowed"
          >
            {status === 'submitting' ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </span>
            ) : (
              'Submit'
            )}
          </button>

          {/* Error Message */}
          {status === 'error' && (
            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-start">
              <svg className="w-5 h-5 mr-2 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="font-semibold">Error</p>
                <p className="text-sm">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Success Modal */}
          {showSuccessModal && (
            <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm w-full text-center">
                <div className="flex justify-center mb-4">
                  <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Form Successfully Submitted</h3>
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="mt-4 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}