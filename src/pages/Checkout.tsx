import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Loader2, CheckCircle, ShoppingBag, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/Navbar';
import { CheckoutSteps, checkoutSteps } from '@/components/checkout/CheckoutSteps';
import { ShippingForm } from '@/components/checkout/ShippingForm';
import { PaymentForm } from '@/components/checkout/PaymentForm';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { OrderReview } from '@/components/checkout/OrderReview';

// Import product images
import headphonesImg from '@/assets/products/headphones.jpg';
import watchImg from '@/assets/products/watch.jpg';

// Demo cart items
const demoCartItems = [
  { id: 1, name: 'Premium Wireless Headphones', price: 299.99, quantity: 1, image: headphonesImg },
  { id: 2, name: 'Minimalist Gold Watch', price: 459.00, quantity: 1, image: watchImg },
];

const savedAddresses = [
  { id: '1', label: 'Home', address: '123 Main Street, Apt 4B, New York, NY 10001' },
  { id: '2', label: 'Office', address: '456 Business Ave, Suite 100, New York, NY 10002' },
];

const Checkout = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState('new');
  const [appliedCoupon, setAppliedCoupon] = useState<string | undefined>();
  const [discount, setDiscount] = useState(0);

  const [shippingData, setShippingData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Calculate totals
  const subtotal = demoCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 200 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax - discount;

  const validateShipping = () => {
    const newErrors: Record<string, string> = {};
    
    if (selectedAddress === 'new') {
      if (!shippingData.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!shippingData.email.trim()) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(shippingData.email)) newErrors.email = 'Invalid email';
      if (!shippingData.phone.trim()) newErrors.phone = 'Phone is required';
      if (!shippingData.address.trim()) newErrors.address = 'Address is required';
      if (!shippingData.city.trim()) newErrors.city = 'City is required';
      if (!shippingData.state.trim()) newErrors.state = 'State is required';
      if (!shippingData.postalCode.trim()) newErrors.postalCode = 'Postal code is required';
      if (!shippingData.country) newErrors.country = 'Country is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors: Record<string, string> = {};
    
    if (paymentMethod === 'card') {
      if (!cardData.number.trim() || cardData.number.replace(/\s/g, '').length < 16) {
        newErrors.cardNumber = 'Valid card number is required';
      }
      if (!cardData.name.trim()) newErrors.cardName = 'Cardholder name is required';
      if (!cardData.expiry.trim() || cardData.expiry.length < 5) {
        newErrors.expiry = 'Valid expiry date is required';
      }
      if (!cardData.cvv.trim() || cardData.cvv.length < 3) {
        newErrors.cvv = 'Valid CVV is required';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && !validateShipping()) return;
    if (currentStep === 2 && !validatePayment()) return;
    
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    setOrderPlaced(true);
  };

  const handleApplyCoupon = async (code: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (code === 'SAVE20' || code === 'LUXE10') {
      setAppliedCoupon(code);
      setDiscount(code === 'SAVE20' ? subtotal * 0.2 : subtotal * 0.1);
      return true;
    }
    return false;
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(undefined);
    setDiscount(0);
  };

  const handleShippingChange = (field: string, value: string) => {
    setShippingData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleCardChange = (field: string, value: string) => {
    setCardData((prev) => ({ ...prev, [field]: value }));
  };

  // Order Success Screen
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 pb-16 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-24 h-24 mx-auto mb-6 rounded-full bg-success/10 flex items-center justify-center"
            >
              <PartyPopper className="w-12 h-12 text-success" />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-bold mb-4"
            >
              Order Placed Successfully!
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground mb-2"
            >
              Thank you for your purchase. Your order #LX{Date.now().toString().slice(-6)} has been confirmed.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground mb-8"
            >
              We've sent a confirmation email to {shippingData.email || 'your email'}.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button asChild size="lg">
                <Link to="/account/orders">View Orders</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/">Continue Shopping</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Shopping
            </Link>
            <h1 className="text-3xl font-bold">Checkout</h1>
          </div>

          {/* Progress Steps */}
          <CheckoutSteps currentStep={currentStep} steps={checkoutSteps} />

          {/* Main Content */}
          <div className="grid lg:grid-cols-3 gap-8 mt-8">
            {/* Form Area */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <ShippingForm
                      key="shipping"
                      formData={shippingData}
                      savedAddresses={savedAddresses}
                      selectedAddress={selectedAddress}
                      errors={errors}
                      onChange={handleShippingChange}
                      onAddressSelect={setSelectedAddress}
                    />
                  )}
                  
                  {currentStep === 2 && (
                    <PaymentForm
                      key="payment"
                      paymentMethod={paymentMethod}
                      cardData={cardData}
                      errors={errors}
                      onPaymentMethodChange={setPaymentMethod}
                      onCardChange={handleCardChange}
                    />
                  )}
                  
                  {currentStep === 3 && (
                    <OrderReview
                      key="review"
                      shippingData={shippingData}
                      paymentMethod={paymentMethod}
                      items={demoCartItems}
                    />
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    disabled={currentStep === 1}
                    className="gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </Button>
                  
                  {currentStep < 3 ? (
                    <Button onClick={handleNext} className="gap-2">
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handlePlaceOrder}
                      disabled={isLoading}
                      className="gap-2 min-w-[160px]"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          Place Order
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <OrderSummary
                items={demoCartItems}
                subtotal={subtotal}
                shipping={shipping}
                tax={tax}
                discount={discount}
                total={total}
                onApplyCoupon={handleApplyCoupon}
                appliedCoupon={appliedCoupon}
                onRemoveCoupon={handleRemoveCoupon}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
