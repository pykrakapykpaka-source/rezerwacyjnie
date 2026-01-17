'use client';

import { useState } from 'react';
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
import UserDesignCard from '../components/UserDesignCard';
import EnterpriseDesignCard from '../components/EnterpriseDesignCard';

const DemoPage = () => {
  const [activeTab, setActiveTab] = useState('overview');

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

  const monthlyData = [
    { month: 'Sty', reservations: 450, revenue: 90000 },
    { month: 'Lut', reservations: 520, revenue: 104000 },
    { month: 'Mar', reservations: 480, revenue: 96000 },
    { month: 'Kwi', reservations: 600, revenue: 120000 },
    { month: 'Maj', reservations: 680, revenue: 136000 },
    { month: 'Cze', reservations: 720, revenue: 144000 },
  ];

  const serviceData = [
    { name: 'Fryzjer', value: 45, color: '#8884d8' },
    { name: 'Kosmetyczka', value: 30, color: '#82ca9d' },
    { name: 'Manicure', value: 15, color: '#ffc658' },
    { name: 'Inne', value: 10, color: '#ff7300' },
  ];

  const recentReservations = [
    { id: 1, name: 'Anna Kowalska', service: 'Fryzjer', date: '2024-01-15', time: '14:00', status: 'confirmed', amount: 120 },
    { id: 2, name: 'Marek Nowak', service: 'Kosmetyczka', date: '2024-01-15', time: '15:30', status: 'pending', amount: 80 },
    { id: 3, name: 'Karolina Wiśniewska', service: 'Manicure', date: '2024-01-15', time: '16:00', status: 'confirmed', amount: 60 },
    { id: 4, name: 'Piotr Zieliński', service: 'Fryzjer', date: '2024-01-15', time: '17:00', status: 'cancelled', amount: 120 },
    { id: 5, name: 'Monika Adamska', service: 'Kosmetyczka', date: '2024-01-15', time: '18:30', status: 'confirmed', amount: 80 },
  ];

  const stats = [
    { title: 'Dzisiejsze rezerwacje', value: '28', change: '+12%', trend: 'up', icon: Calendar },
    { title: 'Przychód dzisiaj', value: '5,600 zł', change: '+8%', trend: 'up', icon: DollarSign },
    { title: 'Nowi klienci', value: '12', change: '+5%', trend: 'up', icon: Users },
    { title: 'Średni czas wizyty', value: '45 min', change: '-2%', trend: 'down', icon: Clock },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">Rezerwacyjnie.pl - Panel Demo</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                A
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Design Cards Section */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Warianty Designu</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Porównaj różne warianty designu panelu administracyjnego. Wybierz ten, który najlepiej pasuje do Twojej marki.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <UserDesignCard />
            <EnterpriseDesignCard />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.trend === 'up' ? 'bg-green-100' : 'bg-red-100'}`}>
                  <stat.icon className={`w-6 h-6 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                {stat.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                )}
                <span className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-1">vs wczoraj</span>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { id: 'overview', name: 'Przegląd' },
                { id: 'reservations', name: 'Rezerwacje' },
                { id: 'analytics', name: 'Analityka' },
                { id: 'clients', name: 'Klienci' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Weekly Reservations */}
                  <div className="bg-white rounded-lg p-6 border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Rezerwacje w tym tygodniu</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={reservationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="reservations" fill="#3b82f6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Revenue Chart */}
                  <div className="bg-white rounded-lg p-6 border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Przychód w tym tygodniu</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={reservationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Monthly Trend */}
                <div className="bg-white rounded-lg p-6 border">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Trend miesięczny</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="reservations" stroke="#3b82f6" strokeWidth={2} />
                      <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Service Distribution */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white rounded-lg p-6 border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Rozkład usług</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={serviceData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                          outerRadius={80}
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

                  {/* Quick Stats */}
                  <div className="bg-white rounded-lg p-6 border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Szybkie statystyki</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                        <div>
                          <p className="text-sm text-gray-600">Dzisiejsze rezerwacje</p>
                          <p className="text-2xl font-bold text-blue-600">28</p>
                        </div>
                        <Calendar className="w-8 h-8 text-blue-600" />
                      </div>
                      <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                        <div>
                          <p className="text-sm text-gray-600">Przychód dzisiaj</p>
                          <p className="text-2xl font-bold text-green-600">5,600 zł</p>
                        </div>
                        <DollarSign className="w-8 h-8 text-green-600" />
                      </div>
                      <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                        <div>
                          <p className="text-sm text-gray-600">Nowi klienci</p>
                          <p className="text-2xl font-bold text-purple-600">12</p>
                        </div>
                        <Users className="w-8 h-8 text-purple-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reservations' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Ostatnie rezerwacje</h3>
                  <div className="flex space-x-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Szukaj rezerwacji..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      + Nowa rezerwacja
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-lg border overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Klient
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Usługa
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Data
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Godzina
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Kwota
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Akcje
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {recentReservations.map((reservation) => (
                        <tr key={reservation.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                                {reservation.name.charAt(0)}
                              </div>
                              <div className="ml-3">
                                <div className="text-sm font-medium text-gray-900">{reservation.name}</div>
                                <div className="flex items-center text-sm text-gray-500">
                                  <Phone className="w-3 h-3 mr-1" />
                                  +48 123 456 789
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {reservation.service}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {reservation.date}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {reservation.time}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {reservation.amount} zł
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(reservation.status)}`}>
                              {getStatusIcon(reservation.status)}
                              <span className="ml-1">
                                {reservation.status === 'confirmed' ? 'Potwierdzona' : 
                                 reservation.status === 'pending' ? 'Oczekująca' : 'Anulowana'}
                              </span>
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button className="text-blue-600 hover:text-blue-900 mr-3">Edytuj</button>
                            <button className="text-red-600 hover:text-red-900">Usuń</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="bg-white rounded-lg p-6 border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Najpopularniejsze usługi</h3>
                    <div className="space-y-3">
                      {serviceData.map((service, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">{service.name}</span>
                          <div className="flex items-center">
                            <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className="h-2 rounded-full" 
                                style={{ width: `${service.value}%`, backgroundColor: service.color }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-900">{service.value}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Godziny szczytu</h3>
                    <div className="space-y-3">
                      {[
                        { time: '10:00', count: 15 },
                        { time: '14:00', count: 22 },
                        { time: '16:00', count: 18 },
                        { time: '18:00', count: 12 },
                      ].map((peak, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">{peak.time}</span>
                          <div className="flex items-center">
                            <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className="h-2 bg-blue-500 rounded-full" 
                                style={{ width: `${(peak.count / 22) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-900">{peak.count}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 border">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Satisfaction Rate</h3>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-600 mb-2">4.8</div>
                      <div className="flex justify-center mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm text-gray-600">Na podstawie 156 opinii</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'clients' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Klienci</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    + Dodaj klienta
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: 'Anna Kowalska', email: 'anna@example.com', phone: '+48 123 456 789', visits: 12, totalSpent: 1440 },
                    { name: 'Marek Nowak', email: 'marek@example.com', phone: '+48 987 654 321', visits: 8, totalSpent: 960 },
                    { name: 'Karolina Wiśniewska', email: 'karolina@example.com', phone: '+48 555 123 456', visits: 15, totalSpent: 1800 },
                    { name: 'Piotr Zieliński', email: 'piotr@example.com', phone: '+48 777 888 999', visits: 6, totalSpent: 720 },
                    { name: 'Monika Adamska', email: 'monika@example.com', phone: '+48 111 222 333', visits: 10, totalSpent: 1200 },
                    { name: 'Tomasz Lewandowski', email: 'tomasz@example.com', phone: '+48 444 555 666', visits: 4, totalSpent: 480 },
                  ].map((client, index) => (
                    <div key={index} className="bg-white rounded-lg border p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-lg font-semibold">
                          {client.name.charAt(0)}
                        </div>
                        <div className="ml-3">
                          <h4 className="text-lg font-semibold text-gray-900">{client.name}</h4>
                          <p className="text-sm text-gray-500">{client.email}</p>
                        </div>
                      </div>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <Phone className="w-4 h-4 mr-2" />
                          {client.phone}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="w-4 h-4 mr-2" />
                          Warszawa, Polska
                        </div>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                        <div>
                          <p className="text-sm text-gray-500">Wizyty</p>
                          <p className="text-lg font-semibold text-gray-900">{client.visits}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Wydane</p>
                          <p className="text-lg font-semibold text-green-600">{client.totalSpent} zł</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoPage; 