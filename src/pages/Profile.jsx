import { useState } from 'react';
import { User, Mail, DollarSign, Shield, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Toast from '../components/ui/Toast';
import { getInitials } from '../utils/helpers';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    income: user?.income || '',
    monthlyBudget: user?.monthlyBudget || '',
    currency: user?.currency || 'USD',
    riskProfile: user?.riskProfile || 'moderate'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const result = await updateProfile({
      ...formData,
      income: formData.income ? parseFloat(formData.income) : 0,
      monthlyBudget: formData.monthlyBudget ? parseFloat(formData.monthlyBudget) : 0
    });

    if (result.success) {
      setToast({ show: true, message: 'Profile updated successfully', type: 'success' });
    } else {
      setToast({ show: true, message: result.error, type: 'error' });
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-milk-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Profile Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account and financial preferences
          </p>
        </div>

        {/* Profile Card */}
        <Card className="mb-6">
          <div className="p-6 flex items-center gap-4 border-b border-gray-200 dark:border-gray-700">
            <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
              <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                {getInitials(user?.name)}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {user?.name}
              </h2>
              <p className="text-gray-500 dark:text-gray-400">{user?.email}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                icon={<User className="w-5 h-5 text-gray-400" />}
              />

              <Input
                label="Email"
                type="email"
                value={user?.email}
                disabled
                icon={<Mail className="w-5 h-5 text-gray-400" />}
              />

              <Input
                label="Monthly Income"
                type="number"
                value={formData.income}
                onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                placeholder="0.00"
                icon={<DollarSign className="w-5 h-5 text-gray-400" />}
              />

              <Input
                label="Monthly Budget"
                type="number"
                value={formData.monthlyBudget}
                onChange={(e) => setFormData({ ...formData, monthlyBudget: e.target.value })}
                placeholder="0.00"
                icon={<DollarSign className="w-5 h-5 text-gray-400" />}
              />

              <Select
                label="Currency"
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                options={[
                  { value: 'USD', label: 'USD - US Dollar' },
                  { value: 'EUR', label: 'EUR - Euro' },
                  { value: 'GBP', label: 'GBP - British Pound' },
                  { value: 'INR', label: 'INR - Indian Rupee' },
                  { value: 'JPY', label: 'JPY - Japanese Yen' },
                  { value: 'CAD', label: 'CAD - Canadian Dollar' },
                  { value: 'AUD', label: 'AUD - Australian Dollar' },
                ]}
              />

              <Select
                label="Risk Profile"
                value={formData.riskProfile}
                onChange={(e) => setFormData({ ...formData, riskProfile: e.target.value })}
                options={[
                  { value: 'conservative', label: 'Conservative - Low risk, steady returns' },
                  { value: 'moderate', label: 'Moderate - Balanced risk and return' },
                  { value: 'aggressive', label: 'Aggressive - Higher risk, higher potential' },
                ]}
                icon={<Shield className="w-5 h-5 text-gray-400" />}
              />
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" isLoading={isLoading}>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </form>
        </Card>

        {/* Risk Profile Info */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            About Risk Profiles
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h4 className="font-medium text-green-800 dark:text-green-400">Conservative</h4>
              <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                Focus on capital preservation with steady, modest returns. Suitable for short-term goals and risk-averse investors.
              </p>
            </div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="font-medium text-blue-800 dark:text-blue-400">Moderate</h4>
              <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                Balance between growth and stability. Good for medium-term goals and balanced portfolio seekers.
              </p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="font-medium text-purple-800 dark:text-purple-400">Aggressive</h4>
              <p className="text-sm text-purple-700 dark:text-purple-300 mt-1">
                Maximize growth potential with higher risk tolerance. Best for long-term goals and young investors.
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </div>
  );
};

export default Profile;
