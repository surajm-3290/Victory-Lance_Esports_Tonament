import React, { useState } from 'react';
import { User, Transaction } from '../types';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, History, CreditCard } from 'lucide-react';

interface WalletProps {
  user: User;
  transactions: Transaction[];
}

const Wallet: React.FC<WalletProps> = ({ user, transactions }) => {
  const [activeTab, setActiveTab] = useState<'transactions' | 'deposit' | 'withdraw'>('transactions');

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Balance Card */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 border border-slate-700 relative overflow-hidden shadow-2xl">
         <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-neon-purple/10 to-transparent pointer-events-none"></div>
         
         <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
               <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1 flex items-center gap-2">
                 <WalletIcon className="w-4 h-4"/> Total Balance
               </p>
               <h1 className="text-5xl font-black text-white mb-2">${user.balance.toFixed(2)}</h1>
               <p className="text-xs text-slate-500">Available for withdrawal</p>
            </div>
            
            <div className="flex gap-3">
               <button 
                 onClick={() => setActiveTab('deposit')}
                 className="bg-neon-blue hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-neon-blue/20"
               >
                  <ArrowDownLeft className="w-4 h-4" /> Deposit
               </button>
               <button 
                 onClick={() => setActiveTab('withdraw')}
                 className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all border border-slate-600"
               >
                  <ArrowUpRight className="w-4 h-4" /> Withdraw
               </button>
            </div>
         </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Navigation */}
         <div className="bg-slate-800 rounded-xl p-4 h-fit border border-slate-700">
            <nav className="space-y-1">
               <button 
                 onClick={() => setActiveTab('transactions')}
                 className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'transactions' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'}`}
               >
                 <History className="w-4 h-4" /> Transaction History
               </button>
               <button 
                 onClick={() => setActiveTab('deposit')}
                 className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'deposit' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'}`}
               >
                 <ArrowDownLeft className="w-4 h-4" /> Deposit Funds
               </button>
               <button 
                 onClick={() => setActiveTab('withdraw')}
                 className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'withdraw' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'}`}
               >
                 <ArrowUpRight className="w-4 h-4" /> Withdraw Funds
               </button>
            </nav>
         </div>

         {/* Panel Content */}
         <div className="col-span-1 md:col-span-2 bg-slate-800 rounded-xl p-6 border border-slate-700 min-h-[400px]">
            {activeTab === 'transactions' && (
               <div>
                  <h3 className="font-bold text-lg mb-4">Recent Transactions</h3>
                  <div className="space-y-3">
                     {transactions.map(tx => (
                        <div key={tx.id} className="bg-slate-900/50 p-4 rounded-lg flex justify-between items-center border border-slate-800 hover:border-slate-700 transition-colors">
                           <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                                 tx.type === 'deposit' || tx.type === 'payout' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                              }`}>
                                 {tx.type === 'deposit' || tx.type === 'payout' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                              </div>
                              <div>
                                 <p className="font-medium text-white">{tx.description}</p>
                                 <p className="text-xs text-slate-500 capitalize">{tx.type} • {tx.date}</p>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className={`font-bold ${tx.amount > 0 ? 'text-green-500' : 'text-white'}`}>
                                 {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                              </p>
                              <p className={`text-xs ${tx.status === 'completed' ? 'text-green-500' : 'text-yellow-500'}`}>{tx.status}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            )}

            {activeTab === 'deposit' && (
               <div>
                  <h3 className="font-bold text-lg mb-4">Add Funds</h3>
                  <div className="space-y-4">
                     <div className="grid grid-cols-3 gap-3 mb-4">
                        {[10, 25, 50, 100].map(amt => (
                           <button key={amt} className="bg-slate-900 border border-slate-700 hover:border-neon-blue py-3 rounded-lg font-bold transition-all">
                              ${amt}
                           </button>
                        ))}
                     </div>
                     <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                        <input type="number" placeholder="Enter custom amount" className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 pl-8 pr-4 focus:outline-none focus:border-neon-blue" />
                     </div>
                     
                     <div className="border-t border-slate-700 my-4 pt-4">
                        <p className="text-sm text-slate-400 mb-3">Select Payment Method</p>
                        <div className="space-y-2">
                           <button className="w-full bg-slate-900 border border-slate-700 hover:border-neon-blue p-3 rounded-lg flex items-center gap-3 transition-colors">
                              <CreditCard className="w-5 h-5 text-slate-400" />
                              <span>Credit / Debit Card</span>
                           </button>
                           <button className="w-full bg-slate-900 border border-slate-700 hover:border-neon-blue p-3 rounded-lg flex items-center gap-3 transition-colors">
                              <span className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold">P</span>
                              <span>PayPal</span>
                           </button>
                        </div>
                     </div>
                     <button className="w-full bg-neon-blue hover:bg-blue-600 text-white font-bold py-3 rounded-xl mt-4">Proceed to Payment</button>
                  </div>
               </div>
            )}
            
            {activeTab === 'withdraw' && (
                <div className="text-center py-12">
                   <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CreditCard className="w-8 h-8 text-slate-500" />
                   </div>
                   <h3 className="font-bold text-lg mb-2">Withdrawals</h3>
                   <p className="text-slate-400 max-w-sm mx-auto mb-6">Withdrawals are processed within 24 hours. Minimum withdrawal amount is $10.00.</p>
                   <button className="bg-slate-700 text-slate-400 cursor-not-allowed px-6 py-3 rounded-xl font-bold">Connect Bank Account</button>
                </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default Wallet;
