import { useState, useEffect } from 'react';
import { Plus, TrendingUp, TrendingDown, Info } from 'lucide-react';
import { investmentAPI } from '../services/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Toast from '../components/ui/Toast';
import { formatCurrency, formatPercentage } from '../utils/helpers';

const INVESTMENT_TYPES = [
  { value: 'stock', label: 'Stock' },
  { value: 'bond', label: 'Bond' },
  { value: 'etf', label: 'ETF' },
  { value: 'mutual_fund', label: 'Mutual Fund' },
  { value: 'crypto', label: 'Cryptocurrency' },
  { value: 'real_estate', label: 'Real Estate' },
  { value: 'commodity', label: 'Commodity' },
  { value: 'other', label: 'Other' },
];

const Investments = () => {
  const [investments, setInvestments] = useState([]);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    type: 'stock',
    quantity: '',
    purchasePrice: '',
    currentPrice: '',
    notes: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [investmentsRes, recommendationsRes] = await Promise.all([
        investmentAPI.getAll(),
        investmentAPI.getRecommendations()
      ]);
      setInvestments(investmentsRes.data.data.investments);
      setRecommendations(recommendationsRes.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await investmentAPI.create({
        ...formData,
        quantity: parseFloat(formData.quantity),
        purchasePrice: parseFloat(formData.purchasePrice),
        currentPrice: formData.currentPrice ? parseFloat(formData.currentPrice) : undefined
      });
      setToast({ show: true, message: 'Investment added successfully', type: 'success' });
      setIsModalOpen(false);
      resetForm();
      fetchData();
    } catch (error) {
      setToast({ show: true, message: 'Error adding investment', type: 'error' });
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      symbol: '',
      type: 'stock',
      quantity: '',
      purchasePrice: '',
      currentPrice: '',
      notes: ''
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const totalValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalInvested = investments.reduce((sum, inv) => sum + inv.costBasis, 0);
  const totalReturn = totalValue - totalInvested;
  const returnPercentage = totalInvested > 0 ? (totalReturn / totalInvested) * 100 : 0;

  return (
    <div className="min-h-screen bg-milk-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Investments
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track and manage your investment portfolio
            </p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Investment
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="p-6">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Portfolio Value</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {formatCurrency(totalValue)}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Invested</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {formatCurrency(totalInvested)}
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Return</p>
            <div className="flex items-center gap-2 mt-1">
              <p className={`text-2xl font-bold ${totalReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {totalReturn >= 0 ? '+' : ''}{formatCurrency(totalReturn)}
              </p>
              <span className={`text-sm ${totalReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ({formatPercentage(returnPercentage)})
              </span>
            </div>
          </Card>
        </div>

        {/* Recommendations */}
        {recommendations?.recommendations && (
          <Card className="p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-5 h-5 text-primary-600" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recommended Allocation for {recommendations.recommendations.profile} Profile
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {Object.entries(recommendations.recommendations.allocation).map(([type, percentage]) => (
                <div key={type} className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-2xl font-bold text-primary-600">{percentage}%</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{type}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Investments List */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Asset</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Type</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Quantity</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Value</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Return</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {investments.length > 0 ? (
                  investments.map((investment) => (
                    <tr key={investment._id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{investment.name}</p>
                          {investment.symbol && (
                            <p className="text-sm text-gray-500">{investment.symbol}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 capitalize">
                          {investment.type.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-900 dark:text-white">
                        {investment.quantity}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <p className="font-medium text-gray-900 dark:text-white">
                          {formatCurrency(investment.currentValue)}
                        </p>
                        <p className="text-sm text-gray-500">
                          @ {formatCurrency(investment.currentPrice || investment.purchasePrice)}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className={`flex items-center justify-end gap-1 ${
                          investment.profitLoss.amount >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {investment.profitLoss.amount >= 0 ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          <span className="font-medium">
                            {investment.profitLoss.amount >= 0 ? '+' : ''}
                            {formatPercentage(investment.profitLoss.percentage)}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                      No investments yet. Add your first investment to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Add Investment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Investment"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Asset Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., Apple Inc."
            required
          />
          
          <Input
            label="Symbol (Optional)"
            value={formData.symbol}
            onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
            placeholder="e.g., AAPL"
          />
          
          <Select
            label="Type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            options={INVESTMENT_TYPES}
            required
          />
          
          <Input
            label="Quantity"
            type="number"
            step="0.0001"
            min="0"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            required
          />
          
          <Input
            label="Purchase Price"
            type="number"
            step="0.01"
            min="0"
            value={formData.purchasePrice}
            onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
            placeholder="Price per unit when purchased"
            required
          />
          
          <Input
            label="Current Price (Optional)"
            type="number"
            step="0.01"
            min="0"
            value={formData.currentPrice}
            onChange={(e) => setFormData({ ...formData, currentPrice: e.target.value })}
            placeholder="Leave empty to use purchase price"
          />
          
          <Input
            label="Notes (Optional)"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Any additional notes"
          />

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Add Investment
            </Button>
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </div>
  );
};

export default Investments;
