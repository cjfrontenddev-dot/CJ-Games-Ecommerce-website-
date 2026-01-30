"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { useAuth } from "@/context/auth-context"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Wallet, Plus, ArrowUpRight, ArrowDownRight, CreditCard, Smartphone, Building2, Gift } from "lucide-react"

const quickAmounts = [500, 1000, 2000, 5000]

const mockTransactions = [
  { id: 1, type: "credit", amount: 5000, description: "Welcome Bonus", date: "2024-01-15" },
  { id: 2, type: "debit", amount: 4999, description: "God of War Ragnarok", date: "2024-01-14" },
  { id: 3, type: "credit", amount: 2000, description: "Added to Wallet", date: "2024-01-12" },
  { id: 4, type: "debit", amount: 5990, description: "DualSense Controller", date: "2024-01-10" },
]

export default function WalletPage() {
  const { user, isAuthenticated, addToWallet } = useAuth()
  const [amount, setAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4">
          <Breadcrumbs items={[{ label: "Wallet" }]} />
          
          <div className="py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
              <Wallet className="h-10 w-10 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Sign in to access your wallet</h1>
            <p className="text-muted-foreground mb-6">
              View your balance and add funds to your CJ Games wallet
            </p>
            <Button asChild className="bg-primary text-primary-foreground">
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const handleAddFunds = async (e: React.FormEvent) => {
    e.preventDefault()
    const amountNum = parseInt(amount)
    if (!amountNum || amountNum <= 0) return

    setIsLoading(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    addToWallet(amountNum)
    setSuccess(true)
    setAmount("")
    setIsLoading(false)

    // Reset success message
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <Breadcrumbs items={[{ label: "Wallet" }]} />

        <div className="py-8">
          <h1 className="text-3xl font-bold mb-8">My Wallet</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Balance Card */}
            <div className="lg:col-span-1">
              <Card className="bg-gradient-to-br from-cj-dark-red to-cj-blood-red text-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                      <Wallet className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-white/80">Available Balance</p>
                      <p className="text-3xl font-bold">₹{user?.walletBalance.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/80">
                    <Gift className="h-4 w-4" />
                    <span>₹100 cashback on next add</span>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 mt-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <ArrowDownRight className="h-5 w-5 text-green-500 mx-auto mb-1" />
                    <p className="text-lg font-bold">₹7,000</p>
                    <p className="text-xs text-muted-foreground">Total Added</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <ArrowUpRight className="h-5 w-5 text-red-500 mx-auto mb-1" />
                    <p className="text-lg font-bold">₹10,989</p>
                    <p className="text-xs text-muted-foreground">Total Spent</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Add Funds */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add Funds
                  </CardTitle>
                  <CardDescription>Top up your wallet to make purchases easier</CardDescription>
                </CardHeader>
                <CardContent>
                  {success && (
                    <div className="mb-4 p-3 rounded-lg bg-green-500/10 text-green-500 text-sm">
                      Funds added successfully! Your new balance is ₹{user?.walletBalance.toLocaleString()}
                    </div>
                  )}

                  <form onSubmit={handleAddFunds} className="space-y-6">
                    {/* Amount Input */}
                    <div className="space-y-2">
                      <Label htmlFor="amount">Amount</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                        <Input
                          id="amount"
                          type="number"
                          placeholder="Enter amount"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          className="pl-8 text-lg"
                          min="100"
                          required
                        />
                      </div>
                    </div>

                    {/* Quick Amount Buttons */}
                    <div className="flex flex-wrap gap-2">
                      {quickAmounts.map((amt) => (
                        <Button
                          key={amt}
                          type="button"
                          variant={amount === String(amt) ? "default" : "outline"}
                          size="sm"
                          onClick={() => setAmount(String(amt))}
                          className={amount === String(amt) ? "bg-primary text-primary-foreground" : ""}
                        >
                          ₹{amt.toLocaleString()}
                        </Button>
                      ))}
                    </div>

                    {/* Payment Method */}
                    <div className="space-y-3">
                      <Label>Payment Method</Label>
                      <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                        <div
                          className={`flex items-center space-x-4 rounded-lg border p-4 cursor-pointer ${
                            paymentMethod === "card" ? "border-primary bg-primary/5" : "border-border"
                          }`}
                          onClick={() => setPaymentMethod("card")}
                        >
                          <RadioGroupItem value="card" id="card" />
                          <CreditCard className="h-5 w-5 text-primary" />
                          <div className="flex-1">
                            <Label htmlFor="card" className="cursor-pointer">Credit/Debit Card</Label>
                            <p className="text-sm text-muted-foreground">Visa, Mastercard, RuPay</p>
                          </div>
                        </div>
                        <div
                          className={`flex items-center space-x-4 rounded-lg border p-4 cursor-pointer ${
                            paymentMethod === "upi" ? "border-primary bg-primary/5" : "border-border"
                          }`}
                          onClick={() => setPaymentMethod("upi")}
                        >
                          <RadioGroupItem value="upi" id="upi" />
                          <Smartphone className="h-5 w-5 text-primary" />
                          <div className="flex-1">
                            <Label htmlFor="upi" className="cursor-pointer">UPI</Label>
                            <p className="text-sm text-muted-foreground">Google Pay, PhonePe, Paytm</p>
                          </div>
                        </div>
                        <div
                          className={`flex items-center space-x-4 rounded-lg border p-4 cursor-pointer ${
                            paymentMethod === "netbanking" ? "border-primary bg-primary/5" : "border-border"
                          }`}
                          onClick={() => setPaymentMethod("netbanking")}
                        >
                          <RadioGroupItem value="netbanking" id="netbanking" />
                          <Building2 className="h-5 w-5 text-primary" />
                          <div className="flex-1">
                            <Label htmlFor="netbanking" className="cursor-pointer">Net Banking</Label>
                            <p className="text-sm text-muted-foreground">All major banks</p>
                          </div>
                        </div>
                      </RadioGroup>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground"
                      size="lg"
                      disabled={isLoading || !amount}
                    >
                      {isLoading ? "Processing..." : `Add ₹${amount || 0} to Wallet`}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Transaction History */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Recent Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockTransactions.map((tx) => (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between py-3 border-b border-border last:border-0"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              tx.type === "credit"
                                ? "bg-green-500/10 text-green-500"
                                : "bg-red-500/10 text-red-500"
                            }`}
                          >
                            {tx.type === "credit" ? (
                              <ArrowDownRight className="h-5 w-5" />
                            ) : (
                              <ArrowUpRight className="h-5 w-5" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{tx.description}</p>
                            <p className="text-sm text-muted-foreground">{tx.date}</p>
                          </div>
                        </div>
                        <span
                          className={`font-semibold ${
                            tx.type === "credit" ? "text-green-500" : "text-red-500"
                          }`}
                        >
                          {tx.type === "credit" ? "+" : "-"}₹{tx.amount.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
