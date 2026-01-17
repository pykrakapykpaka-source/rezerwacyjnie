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
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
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
  Search,
  Rocket,
  Zap,
  Target,
  Award
} from 'lucide-react';

const EnterpriseDesignCard = () => {
  // Sample data for charts
  const reservationData = [
    { name: 'Pon', reservations: 45, revenue: 8900 },
    { name: 'Wt', reservations: 52, revenue: 10400 },
    { name: 'Śr', reservations: 48, revenue: 9600 },
    { name: 'Czw', reservations: 65, revenue: 13000 },
    { name: 'Pt', reservations: 58, revenue: 11600 },
    { name: 'Sob', reservations: 75, revenue: 15000 },
    { name: 'Ndz', reservations: 62, revenue: 12400 },
  ];

  const performanceData = [
    { metric: 'Rezerwacje', value: 85, fullMark: 100 },
    { metric: 'Satisfaction', value: 92, fullMark: 100 },
    { metric: 'Revenue', value: 78, fullMark: 100 },
    { metric: 'Efficiency', value: 88, fullMark: 100 },
    { metric: 'Growth', value: 95, fullMark: 100 },
  ];

  const serviceData = [
    { name: 'Premium Fryzjer', value: 35, color: '#8b5cf6' },
    { name: 'VIP Kosmetyczka', value: 25, color: '#10b981' },
    { name: 'Elite Manicure', value: 20, color: '#6366f1' },
    { name: 'Luxury Spa', value: 20, color: '#f59e0b' },
  ];

  const stats = [
    { title: 'Dzisiejsze rezerwacje', value: '75', change: '+18%', trend: 'up', icon: Rocket },
    { title: 'Przychód dzisiaj', value: '15,200 zł', change: '+22%', trend: 'up', icon: DollarSign },
    { title: 'VIP klienci', value: '28', change: '+15%', trend: 'up', icon: Award },
    { title: 'Efektywność', value: '94%', change: '+8%', trend: 'up', icon: Target },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-purple-600 bg-purple-100';
      case 'pending': return 'text-green-600 bg-green-100';
      case 'cancelled': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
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
    { id: 1, name: 'Maria Kowalska', service: 'Premium Fryzjer', date: '2024-01-15', time: '14:00', status: 'confirmed', amount: 280 },
    { id: 2, name: 'Jan Nowak', service: 'VIP Kosmetyczka', date: '2024-01-15', time: '15:30', status: 'pending', amount: 180 },
    { id: 3, name: 'Ewa Wiśniewska', service: 'Elite Manicure', date: '2024-01-15', time: '16:00', status: 'confirmed', amount: 120 },
  ];

  return (
    <div className="rounded-xl border-2 overflow-hidden bg-gradient-to-br from-gray-50 via-purple-50 to-green-50 border-purple-200">
      {/* Header with Rocket Design */}
      <div className="p-6 border-b bg-gradient-to-r from-purple-100 to-green-100 border-purple-200 relative overflow-hidden">
        {/* Rocket Background Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
          <Rocket className="w-full h-full text-purple-600" />
        </div>
        <div className="absolute bottom-0 left-0 w-24 h-24 opacity-10">
          <Zap className="w-full h-full text-green-600" />
        </div>
        
        <div className="flex justify-between items-center relative z-10">
          <div>
            <h3 className="text-xl font-bold text-gray-800 flex items-center">
              <Rocket className="w-6 h-6 mr-2 text-purple-600" />
              No.2 - Wersja Enterprise
            </h3>
            <p className="text-sm text-gray-600">
              Premium design z elementami rocket i paletą purple/green
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 rounded-lg text-purple-500 hover:text-purple-700 hover:bg-purple-100">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg text-green-500 hover:text-green-700 hover:bg-green-100">
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-green-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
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
            <div key={index} className="rounded-lg p-4 bg-gradient-to-br from-gray-100 to-purple-50 border border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">
                    {stat.title}
                  </p>
                  <p className="text-lg font-bold text-gray-800">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-2 rounded-full ${
                  stat.trend === 'up' ? 'bg-green-200' : 'bg-purple-200'
                }`}>
                  <stat.icon className={`w-5 h-5 ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-purple-600'
                  }`} />
                </div>
              </div>
              <div className="mt-2 flex items-center">
                {stat.trend === 'up' ? (
                  <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
                ) : (
                  <TrendingDown className="w-3 h-3 mr-1 text-purple-500" />
                )}
                <span className={`text-xs ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-purple-600'
                }`}>
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Performance Radar Chart */}
          <div className="rounded-lg p-4 bg-gradient-to-br from-gray-100 to-purple-50 border border-purple-200">
            <h4 className="text-sm font-semibold mb-3 text-gray-800 flex items-center">
              <Target className="w-4 h-4 mr-2 text-purple-600" />
              Metryki wydajności
            </h4>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={performanceData}>
                <PolarGrid stroke="#8b5cf6" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: '#6b7280' }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: '#6b7280' }} />
                <Radar
                  name="Performance"
                  dataKey="value"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                  fillOpacity={0.3}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Premium Service Distribution */}
          <div className="rounded-lg p-4 bg-gradient-to-br from-gray-100 to-green-50 border border-green-200">
            <h4 className="text-sm font-semibold mb-3 text-gray-800 flex items-center">
              <Award className="w-4 h-4 mr-2 text-green-600" />
              Premium usługi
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
                  fill="#8b5cf6"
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

        {/* Revenue Trend */}
        <div className="rounded-lg p-4 bg-gradient-to-br from-gray-100 to-purple-50 border border-purple-200 mb-6">
          <h4 className="text-sm font-semibold mb-3 text-gray-800 flex items-center">
            <TrendingUp className="w-4 h-4 mr-2 text-purple-600" />
            Trend przychodów (tydzień)
          </h4>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={reservationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} />
              <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
              <Tooltip />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#8b5cf6" 
                fill="#8b5cf6" 
                fillOpacity={0.3} 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* VIP Reservations */}
        <div className="rounded-lg p-4 bg-gradient-to-br from-gray-100 to-green-50 border border-green-200">
          <h4 className="text-sm font-semibold mb-3 text-gray-800 flex items-center">
            <Star className="w-4 h-4 mr-2 text-green-600" />
            VIP Rezerwacje
          </h4>
          <div className="space-y-2">
            {recentReservations.map((reservation) => (
              <div key={reservation.id} className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-purple-100 to-green-100">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-green-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    {reservation.name.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-800">
                      {reservation.name}
                    </p>
                    <p className="text-xs text-gray-600">
                      {reservation.service} • {reservation.date} {reservation.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-800">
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

export default EnterpriseDesignCard; 