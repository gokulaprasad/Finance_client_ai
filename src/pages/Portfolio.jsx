import { useState, useEffect } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, Area, AreaChart
} from 'recharts';
import { 
  TrendingUp, TrendingDown, DollarSign, PieChart as PieChartIcon, 
  Calendar, ArrowUpRight, ArrowDownRight, Wallet
} from 'lucide-react';
import { investmentAPI } from '../services/api';
import Card from '../components/ui/Card';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { formatCurrency, formatPercentage, getChartColor } from '../utils/helpers';

const Portfolio = () => {
  const [portfolioData, setPortfolioData] = useState(null);
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('1Y');

  useEffect(() => {
    fetchPortfolioData();
  }, []);

  const fetchPortfolioData = async () => {
    try {
      const [portfolioRes, investmentsRes] = await Promise.all([
        investmentAPI.getPortfolio(),
        investmentAPI.getAll()
      ]);
      setPortfolioData(portfolioRes.data.data);
      setInvestments(investmentsRes.data.data.investments);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-milk-100 dark:bg-gray-900">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const { summary, allocation, byType } = portfolioData || {};
  
  // Prepare allocation chart data
  const allocationData = allocation?.map((item, index) => ({
    name: item.name,
    value: item.value,
    percentage: parseFloat(item.percentage),
    color: getChartColor(index)
  })) || [];

  // Mock performance data (would come from API in production)
  const performanceData = [
    { month: 'Jan', value: summary?.totalInvested * 0.95 || 0 },
    { month: 'Feb', value: summary?.totalInvested * 0.97 || 0 },
    { month: 'Mar', value: summary?.totalInvested * 0.98 || 0 },
    { month: 'Apr', value: summary?.totalInvested * 1.0 || 0 },
    { month: 'May', value: summary?.totalInvested * 1.02 || 0 },
    { month: 'Jun', value: summary?.totalCurrentValue * 0.99 || 0 },
    { month: 'Jul', value: summary?.totalCurrentValue * 1.0 || 0 },
    { month: 'Aug', value: summary?.totalCurrentValue * 1.01 || 0 },
    { month: 'Sep', value: summary?.totalCurrentValue * 1.02 || 0 },
    { month: 'Oct', value: summary?.totalCurrentValue * 1.01 || 0 },
    { month: 'Nov', value: summary?.totalCurrentValue * 1.03 || 0 },
    { month: 'Dec', value: summary?.totalCurrentValue || 0 },
  ];

  const isPositiveReturn = (summary?.totalProfitLoss || 0) >= 0;

  return (
    <div className="min-h-screen bg-milk-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Portfolio Overview
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your investment performance and asset allocation
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                <Wallet className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Value</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(summary?.totalCurrentValue || 0)}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                <DollarSign className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Invested</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(summary?.totalInvested || 0)}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl ${isPositiveReturn ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                {isPositiveReturn ? (
                  <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
                ) : (
                  <TrendingDown className="w-6 h-6 text-red-600 dark:text-red-400" />
                )}
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Return</p>
                <p className={`text-xl font-bold ${isPositiveReturn ? 'text-green-600' : 'text-red-600'}`}>
                  {isPositiveReturn ? '+' : ''}{formatCurrency(summary?.totalProfitLoss || 0)}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl ${isPositiveReturn ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                {isPositiveReturn ? (
                  <ArrowUpRight className="w-6 h-6 text-green-600 dark:text-green-400" />
                ) : (
                  <ArrowDownRight className="w-6 h-6 text-red-600 dark:text-red-400" />
                )}
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Return %</p>
                <p className={`text-xl font-bold ${isPositiveReturn ? 'text-green-600' : 'text-red-600'}`}>
                  {isPositiveReturn ? '+' : ''}{formatPercentage(summary?.totalReturnPercentage || 0)}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Performance Chart */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Portfolio Performance
              </h3>
              <div className="flex gap-2">
                {['1M', '3M', '6M', '1Y', 'ALL'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                      timeRange === range
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" stroke="#6B7280" />
                  <YAxis 
                    stroke="#6B7280" 
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <RechartsTooltip 
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: 'none',
                      borderRadius: '8px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#6366F1" 
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Asset Allocation */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <PieChartIcon className="w-5 h-5" />
              Asset Allocation
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={120}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    formatter={(value, name, props) => [
                      formatCurrency(value),
                      `${name} (${props.payload.percentage.toFixed(1)}%)`
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Legend */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              {allocationData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {item.name} ({item.percentage.toFixed(1)}%)
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Holdings Table */}
        <Card>
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Your Holdings
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Asset</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Quantity</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Avg Price</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Current Price</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Value</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Return</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {investments.length > 0 ? (
                  investments.map((inv) => {
                    const isProfit = inv.profitLoss.amount >= 0;
                    return (
                      <tr key={inv._id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{inv.name}</p>
                            {inv.symbol && (
                              <p className="text-sm text-gray-500">{inv.symbol}</p>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right text-gray-900 dark:text-white">
                          {inv.quantity}
                        </td>
                        <td className="px-6 py-4 text-right text-gray-600 dark:text-gray-400">
                          {formatCurrency(inv.purchasePrice)}
                        </td>
                        <td className="px-6 py-4 text-right text-gray-900 dark:text-white">
                          {formatCurrency(inv.currentPrice || inv.purchasePrice)}
                        </td>
                        <td className="px-6 py-4 text-right font-medium text-gray-900 dark:text-white">
                          {formatCurrency(inv.currentValue)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className={`flex items-center justify-end gap-1 ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
                            {isProfit ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                            <span>{formatPercentage(inv.profitLoss.percentage)}</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                      No investments yet. Add your first investment to see it here.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Portfolio;
