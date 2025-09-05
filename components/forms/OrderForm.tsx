'use client'

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X, Plus, Minus } from "lucide-react"
import StripeCheckout from './StripeCheckout'

interface OrderFormProps {
  isOpen: boolean
  onClose: () => void
}

export default function OrderForm({ isOpen, onClose }: OrderFormProps) {
  const [quantity, setQuantity] = useState(1)
  const [showCheckout, setShowCheckout] = useState(false)
  
  const unitPrice = 49.99
  const originalPrice = 59.99
  const savings = originalPrice - unitPrice
  const totalAmount = quantity * unitPrice
  const totalSavings = quantity * savings

  const handleQuantityChange = (change: number) => {
    const newQuantity = Math.max(1, quantity + change)
    setQuantity(newQuantity)
  }

  const handleProceedToCheckout = () => {
    setShowCheckout(true)
  }

  const handleBackToOrder = () => {
    setShowCheckout(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            {showCheckout ? 'Secure Checkout' : 'Complete Your Order'}
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        {!showCheckout ? (
          <div className="space-y-6">
            {/* Product Summary */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🎯</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">
                    NeckRelief™ Smart Heated Neck Massager
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-2xl font-bold text-blue-600">${unitPrice}</span>
                    <span className="text-lg text-gray-500 line-through">${originalPrice}</span>
                    <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                      Save ${savings}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-4">
              <Label className="text-lg font-semibold">Quantity</Label>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <Input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 text-center"
                  min="1"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(1)}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              {/* Bulk Discount */}
              {quantity >= 2 && (
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <p className="text-green-800 font-semibold">
                    🎉 Bulk Discount Applied! Buy 2+ and save 20% on additional items
                  </p>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="bg-white border rounded-lg p-6">
              <h4 className="text-lg font-semibold mb-4">Order Summary</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal ({quantity} item{quantity > 1 ? 's' : ''})</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>You Save</span>
                  <span>-${totalSavings.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-600 font-semibold">FREE</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-blue-600">${totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Guarantees */}
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl mb-2">🛡️</div>
                <h5 className="font-semibold">30-Day Guarantee</h5>
                <p className="text-sm text-gray-600">Risk-free trial</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-2xl mb-2">🚚</div>
                <h5 className="font-semibold">Free Shipping</h5>
                <p className="text-sm text-gray-600">5-7 business days</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl mb-2">🔒</div>
                <h5 className="font-semibold">Secure Payment</h5>
                <p className="text-sm text-gray-600">SSL encrypted</p>
              </div>
            </div>

            {/* CTA Button */}
            <Button 
              onClick={handleProceedToCheckout}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 text-lg font-semibold"
              size="lg"
            >
              Proceed to Secure Checkout - ${totalAmount.toFixed(2)}
            </Button>

            <p className="text-xs text-gray-500 text-center">
              By proceeding, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <Button 
              variant="outline" 
              onClick={handleBackToOrder}
              className="mb-4"
            >
              ← Back to Order Details
            </Button>
            
            <StripeCheckout 
              quantity={quantity}
              unitPrice={unitPrice}
              totalAmount={totalAmount}
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
