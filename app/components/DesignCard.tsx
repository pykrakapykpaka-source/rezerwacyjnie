'use client';

import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  Calendar, 
  Clock, 
  Users, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  CheckCircle,
  XCircle,
  AlertCircle,
  Star,
  Phone,
  Mail,
  MapPin,
  Settings,
  Bell,
  Search
} from 'lucide-react';

interface DesignCardProps {
  variant: 'current' | 'updated';
  title: string;
  description: string;
}

const DesignCard = ({ variant, title, description }: DesignCardProps) => {
  const isUpdated = variant === 'updated';
  
  // Sample data for charts
  const reservationData = [
    { name: 'Pon', reservations: 12, revenue: 2400 },
    { name: 'Wt', reservations: 19, revenue: 3800 },
    { name: 'Śr', reservations: 15, revenue: 3000 },
    { name: 'Czw', reservations: 25, revenue: 5000 },
    { name: 'Pt', reservations: 22, revenue: 4400 },
    { name: 'Sob', reservations: 35, revenue: 7000 },
    { name: 'Ndz', reservations: 28, revenue: 5600 },
  ];

  const serviceData = [
    { name: 'Fryzjer', value: 45, color: isUpdated ? '#6b7280' : '#8884d8' },
    { name: 'Kosmetyczka', value: 30, color: isUpdated ? '#9ca3af' : '#82ca9d' },
    { name: 'Manicure', value: 15, color: isUpdated ? '#d1d5db' : '#ffc658' },
    { name: 'Inne', value: 10, color: isUpdated ? '#e5e7eb' : '#ff7300' },
  ];

  const stats = [
    { title: 'Dzisiejsze rezerwacje', value: '28', change: '+12%', trend: 'up', icon: Calendar },
    { title: 'Przychód dzisiaj', value: '5,600 zł', change: '+8%', trend: 'up', icon: DollarSign },
    { title: 'Nowi klienci', value: '12', change: '+5%', trend: 'up', icon: Users },
    { title: 'Średni czas wizyty', value: '45 min', change: '-2%', trend: 'down', icon: Clock },
  ];

  const getStatusColor = (status: string) => {
    if (isUpdated) {
      switch (status) {
        case 'confirmed': return 'text-gray-600 bg-gray-100';
        case 'pending': return 'text-zinc-600 bg-zinc-100';
        case 'cancelled': return 'text-gray-600 bg-gray-100';
        default: return 'text-gray-600 bg-gray-100';
      }
    } else {
      switch (status) {
        case 'confirmed': return 'text-green-600 bg-green-100';
        case 'pending': return 'text-yellow-600 bg-yellow-100';
        case 'cancelled': return 'text-red-600 bg-red-100';
        default: return 'text-gray-600 bg-gray-100';
      }
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <AlertCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const recentReservations = [
    { id: 1, name: 'Anna Kowalska', service: 'Fryzjer', date: '2024-01-15', time: '14:00', status: 'confirmed', amount: 120 },
    { id: 2, name: 'Marek Nowak', service: 'Kosmetyczka', date: '2024-01-15', time: '15:30', status: 'pending', amount: 80 },
    { id: 3, name: 'Karolina Wiśniewska', service: 'Manicure', date: '2024-01-15', time: '16:00', status: 'confirmed', amount: 60 },
  ];

  return (
    <div className={`rounded-xl border-2 overflow-hidden ${
      isUpdated 
        ? 'bg-gradient-to-br from-gray-50 via-zinc-50 to-gray-100 border-gray-200' 
        : 'bg-white border-gray-200'
    }`}>
      {/* Header */}
      <div className={`p-6 border-b ${
        isUpdated ? 'bg-gray-100 border-gray-200' : 'bg-white border-gray-200'
      }`}>
        <div className="flex justify-between items-center">
          <div>
            <h3 className={`text-xl font-bold ${
              isUpdated ? 'text-gray-800' : 'text-gray-900'
            }`}>
              {title}
            </h3>
            <p className={`text-sm ${
              isUpdated ? 'text-gray-600' : 'text-gray-500'
            }`}>
              {description}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button className={`p-2 rounded-lg ${
              isUpdated ? 'text-gray-500 hover:text-gray-700 hover:bg-gray-200' : 'text-gray-400 hover:text-gray-500'
            }`}>
              <Bell className="w-5 h-5" />
            </button>
            <button className={`p-2 rounded-lg ${
              isUpdated ? 'text-gray-500 hover:text-gray-700 hover:bg-gray-200' : 'text-gray-400 hover:text-gray-500'
            }`}>
              <Settings className="w-5 h-5" />
            </button>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold ${
              isUpdated ? 'bg-gray-600' : 'bg-blue-500'
            }`}>
              A
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className={`rounded-lg p-4 ${
              isUpdated ? 'bg-gray-100 border border-gray-200' : 'bg-white shadow'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-xs font-medium ${
                    isUpdated ? 'text-gray-600' : 'text-gray-600'
                  }`}>
                    {stat.title}
                  </p>
                  <p className={`text-lg font-bold ${
                    isUpdated ? 'text-gray-800' : 'text-gray-900'
                  }`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`p-2 rounded-full ${
                  isUpdated 
                    ? stat.trend === 'up' ? 'bg-gray-200' : 'bg-zinc-200'
                    : stat.trend === 'up' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  <stat.icon className={`w-5 h-5 ${
                    isUpdated 
                      ? stat.trend === 'up' ? 'text-gray-600' : 'text-zinc-600'
                      : stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`} />
                </div>
              </div>
              <div className="mt-2 flex items-center">
                {stat.trend === 'up' ? (
                  <TrendingUp className={`w-3 h-3 mr-1 ${
                    isUpdated ? 'text-gray-500' : 'text-green-500'
                  }`} />
                ) : (
                  <TrendingDown className={`w-3 h-3 mr-1 ${
                    isUpdated ? 'text-zinc-500' : 'text-red-500'
                  }`} />
                )}
                <span className={`text-xs ${
                  isUpdated 
                    ? stat.trend === 'up' ? 'text-gray-600' : 'text-zinc-600'
                    : stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Weekly Reservations */}
          <div className={`rounded-lg p-4 ${
            isUpdated ? 'bg-gray-100 border border-gray-200' : 'bg-white border'
          }`}>
            <h4 className={`text-sm font-semibold mb-3 ${
              isUpdated ? 'text-gray-800' : 'text-gray-900'
            }`}>
              Rezerwacje w tym tygodniu
            </h4>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={reservationData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isUpdated ? '#d1d5db' : '#e5e7eb'} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: isUpdated ? '#6b7280' : '#374151' }} />
                <YAxis tick={{ fontSize: 12, fill: isUpdated ? '#6b7280' : '#374151' }} />
                <Tooltip />
                <Bar dataKey="reservations" fill={isUpdated ? '#6b7280' : '#3b82f6'} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Service Distribution */}
          <div className={`rounded-lg p-4 ${
            isUpdated ? 'bg-gray-100 border border-gray-200' : 'bg-white border'
          }`}>
            <h4 className={`text-sm font-semibold mb-3 ${
              isUpdated ? 'text-gray-800' : 'text-gray-900'
            }`}>
              Rozkład usług
            </h4>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={serviceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                  outerRadius={60}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Reservations */}
        <div className={`rounded-lg p-4 ${
          isUpdated ? 'bg-gray-100 border border-gray-200' : 'bg-white border'
        }`}>
          <h4 className={`text-sm font-semibold mb-3 ${
            isUpdated ? 'text-gray-800' : 'text-gray-900'
          }`}>
            Ostatnie rezerwacje
          </h4>
          <div className="space-y-2">
            {recentReservations.map((reservation) => (
              <div key={reservation.id} className={`flex items-center justify-between p-3 rounded-lg ${
                isUpdated ? 'bg-gray-200' : 'bg-gray-50'
              }`}>
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold ${
                    isUpdated ? 'bg-gray-600' : 'bg-blue-500'
                  }`}>
                    {reservation.name.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <p className={`text-sm font-medium ${
                      isUpdated ? 'text-gray-800' : 'text-gray-900'
                    }`}>
                      {reservation.name}
                    </p>
                    <p className={`text-xs ${
                      isUpdated ? 'text-gray-600' : 'text-gray-500'
                    }`}>
                      {reservation.service} • {reservation.date} {reservation.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-medium ${
                    isUpdated ? 'text-gray-800' : 'text-gray-900'
                  }`}>
                    {reservation.amount} zł
                  </span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                    {getStatusIcon(reservation.status)}
                    <span className="ml-1">
                      {reservation.status === 'confirmed' ? 'Potwierdzona' : 
                       reservation.status === 'pending' ? 'Oczekująca' : 'Anulowana'}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignCard; 