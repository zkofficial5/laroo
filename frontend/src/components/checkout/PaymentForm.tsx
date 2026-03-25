import { motion } from 'framer-motion';
import { CreditCard, Wallet, Banknote, Lock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface PaymentFormProps {
  paymentMethod: string;
  cardData: {
    number: string;
    name: string;
    expiry: string;
    cvv: string;
  };
  errors: Record<string, string>;
  onPaymentMethodChange: (method: string) => void;
  onCardChange: (field: string, value: string) => void;
}

const paymentMethods = [
  {
    id: 'card',
    name: 'Credit/Debit Card',
    description: 'Visa, Mastercard, American Express',
    icon: CreditCard,
  },
  {
    id: 'wallet',
    name: 'UPay / Digital Wallet',
    description: 'PayPal, Apple Pay, Google Pay',
    icon: Wallet,
  },
  {
    id: 'cod',
    name: 'Cash on Delivery',
    description: 'Pay when you receive your order',
    icon: Banknote,
  },
];

export const PaymentForm = ({
  paymentMethod,
  cardData,
  errors,
  onPaymentMethodChange,
  onCardChange,
}: PaymentFormProps) => {
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <CreditCard className="w-5 h-5 text-primary" />
        <span className="font-semibold">Payment Method</span>
      </div>

      <RadioGroup value={paymentMethod} onValueChange={onPaymentMethodChange}>
        <div className="grid gap-3">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <label
                key={method.id}
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === method.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <RadioGroupItem value={method.id} />
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  paymentMethod === method.id ? 'bg-primary/10' : 'bg-secondary'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    paymentMethod === method.id ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                </div>
                <div>
                  <p className="font-medium text-foreground">{method.name}</p>
                  <p className="text-sm text-muted-foreground">{method.description}</p>
                </div>
              </label>
            );
          })}
        </div>
      </RadioGroup>

      {/* Card Details Form */}
      {paymentMethod === 'card' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-4 pt-6 border-t border-border"
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Lock className="w-4 h-4" />
            <span>Your payment information is encrypted and secure</span>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cardNumber">Card Number *</Label>
            <Input
              id="cardNumber"
              value={cardData.number}
              onChange={(e) => onCardChange('number', formatCardNumber(e.target.value))}
              placeholder="1234 5678 9012 3456"
              maxLength={19}
              className={errors.cardNumber ? 'border-destructive' : ''}
            />
            {errors.cardNumber && (
              <p className="text-sm text-destructive">{errors.cardNumber}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="cardName">Cardholder Name *</Label>
            <Input
              id="cardName"
              value={cardData.name}
              onChange={(e) => onCardChange('name', e.target.value)}
              placeholder="JOHN DOE"
              className={errors.cardName ? 'border-destructive' : ''}
            />
            {errors.cardName && (
              <p className="text-sm text-destructive">{errors.cardName}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expiry">Expiry Date *</Label>
              <Input
                id="expiry"
                value={cardData.expiry}
                onChange={(e) => onCardChange('expiry', formatExpiry(e.target.value))}
                placeholder="MM/YY"
                maxLength={5}
                className={errors.expiry ? 'border-destructive' : ''}
              />
              {errors.expiry && (
                <p className="text-sm text-destructive">{errors.expiry}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="cvv">CVV *</Label>
              <Input
                id="cvv"
                value={cardData.cvv}
                onChange={(e) => onCardChange('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="123"
                maxLength={4}
                type="password"
                className={errors.cvv ? 'border-destructive' : ''}
              />
              {errors.cvv && (
                <p className="text-sm text-destructive">{errors.cvv}</p>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {paymentMethod === 'wallet' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="p-4 rounded-xl bg-secondary/50 border border-border"
        >
          <p className="text-sm text-muted-foreground">
            You will be redirected to complete payment after reviewing your order.
          </p>
        </motion.div>
      )}

      {paymentMethod === 'cod' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="p-4 rounded-xl bg-warning/10 border border-warning/30"
        >
          <p className="text-sm text-warning-foreground">
            A fee of $5.00 will be added for Cash on Delivery orders.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};
