"use client";

import { useState } from "react";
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
  Radar,
} from "recharts";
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
  Award,
  Check,
  Crown,
} from "lucide-react";

const DemoPage = () => {
  const [activeVersion, setActiveVersion] = useState<"user" | "enterprise">(
    "user"
  );

  // Sample data for charts
  const userReservationData = [
    { name: "Pon", reservations: 12, revenue: 2400 },
    { name: "Wt", reservations: 19, revenue: 3800 },
    { name: "Śr", reservations: 15, revenue: 3000 },
    { name: "Czw", reservations: 25, revenue: 5000 },
    { name: "Pt", reservations: 22, revenue: 4400 },
    { name: "Sob", reservations: 35, revenue: 7000 },
    { name: "Ndz", reservations: 28, revenue: 5600 },
  ];

  const enterpriseReservationData = [
    { name: "Pon", reservations: 45, revenue: 8900 },
    { name: "Wt", reservations: 52, revenue: 10400 },
    { name: "Śr", reservations: 48, revenue: 9600 },
    { name: "Czw", reservations: 65, revenue: 13000 },
    { name: "Pt", reservations: 58, revenue: 11600 },
    { name: "Sob", reservations: 75, revenue: 15000 },
    { name: "Ndz", reservations: 62, revenue: 12400 },
  ];

  const userServiceData = [
    { name: "Fryzjer", value: 45, color: "#8884d8" },
    { name: "Kosmetyczka", value: 30, color: "#82ca9d" },
    { name: "Manicure", value: 15, color: "#ffc658" },
    { name: "Inne", value: 10, color: "#ff7300" },
  ];

  const enterpriseServiceData = [
    { name: "Premium Fryzjer", value: 35, color: "#8b5cf6" },
    { name: "VIP Kosmetyczka", value: 25, color: "#10b981" },
    { name: "Elite Manicure", value: 20, color: "#6366f1" },
    { name: "Luxury Spa", value: 20, color: "#f59e0b" },
  ];

  const performanceData = [
    { metric: "Rezerwacje", value: 85, fullMark: 100 },
    { metric: "Satisfaction", value: 92, fullMark: 100 },
    { metric: "Revenue", value: 78, fullMark: 100 },
    { metric: "Efficiency", value: 88, fullMark: 100 },
    { metric: "Growth", value: 95, fullMark: 100 },
  ];

  const userStats = [
    {
      title: "Dzisiejsze rezerwacje",
      value: "28",
      change: "+12%",
      trend: "up",
      icon: Calendar,
    },
    {
      title: "Przychód dzisiaj",
      value: "5,600 zł",
      change: "+8%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "Nowi klienci",
      value: "12",
      change: "+5%",
      trend: "up",
      icon: Users,
    },
    {
      title: "Średni czas wizyty",
      value: "45 min",
      change: "-2%",
      trend: "down",
      icon: Clock,
    },
  ];

  const enterpriseStats = [
    {
      title: "Dzisiejsze rezerwacje",
      value: "75",
      change: "+18%",
      trend: "up",
      icon: Rocket,
    },
    {
      title: "Przychód dzisiaj",
      value: "15,200 zł",
      change: "+22%",
      trend: "up",
      icon: DollarSign,
    },
    {
      title: "VIP klienci",
      value: "28",
      change: "+15%",
      trend: "up",
      icon: Award,
    },
    {
      title: "Efektywność",
      value: "94%",
      change: "+8%",
      trend: "up",
      icon: Target,
    },
  ];

  const userReservations = [
    {
      id: 1,
      name: "Anna Kowalska",
      service: "Fryzjer",
      date: "2024-01-15",
      time: "14:00",
      status: "confirmed",
      amount: 120,
    },
    {
      id: 2,
      name: "Marek Nowak",
      service: "Kosmetyczka",
      date: "2024-01-15",
      time: "15:30",
      status: "pending",
      amount: 80,
    },
    {
      id: 3,
      name: "Karolina Wiśniewska",
      service: "Manicure",
      date: "2024-01-15",
      time: "16:00",
      status: "confirmed",
      amount: 60,
    },
  ];

  const enterpriseReservations = [
    {
      id: 1,
      name: "Maria Kowalska",
      service: "Premium Fryzjer",
      date: "2024-01-15",
      time: "14:00",
      status: "confirmed",
      amount: 280,
    },
    {
      id: 2,
      name: "Jan Nowak",
      service: "VIP Kosmetyczka",
      date: "2024-01-15",
      time: "15:30",
      status: "pending",
      amount: 180,
    },
    {
      id: 3,
      name: "Ewa Wiśniewska",
      service: "Elite Manicure",
      date: "2024-01-15",
      time: "16:00",
      status: "confirmed",
      amount: 120,
    },
  ];

  const getStatusColor = (status: string, isEnterprise: boolean = false) => {
    if (isEnterprise) {
      switch (status) {
        case "confirmed":
          return "text-purple-600 bg-purple-100";
        case "pending":
          return "text-green-600 bg-green-100";
        case "cancelled":
          return "text-gray-600 bg-gray-100";
        default:
          return "text-gray-600 bg-gray-100";
      }
    } else {
      switch (status) {
        case "confirmed":
          return "text-green-600 bg-green-100";
        case "pending":
          return "text-yellow-600 bg-yellow-100";
        case "cancelled":
          return "text-red-600 bg-red-100";
        default:
          return "text-gray-600 bg-gray-100";
      }
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-4 h-4" />;
      case "pending":
        return <AlertCircle className="w-4 h-4" />;
      case "cancelled":
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const pricingPlans = [
    {
      name: "Premium",
      price: "190",
      period: "/miesiąc",
      description: "Dla małych salonów i specjalistów",
      features: [
        "Do 5 pracowników",
        "Podstawowe raporty",
        "Wsparcie email",
        "Integracja z Booksy",
        "Aplikacja mobilna",
      ],
      popular: false,
      type: "user" as const,
    },
    {
      name: "Enterprise",
      price: "390",
      period: "/miesiąc",
      description: "Dla dużych salonów i sieci",
      features: [
        "Nielimitowani pracownicy",
        "Zaawansowane analityki",
        "Wsparcie 24/7",
        "Integracje premium",
        "API dostęp",
        "Szkolenia zespołu",
        "Dedykowany opiekun",
      ],
      popular: true,
      type: "enterprise" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-500 p-6">
      {/* Pricing Header */}
      <div className="bg-white p-2 shadow-sm border-b border-slate-500 rounded-t-3xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex flex-col">
              <h1 className="text-xl font-semibold text-gray-900">
                Panel Rezerwacji
              </h1>
              <span className="text-sm text-gray-500">Demo</span>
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
      </div>

      {/* Pricing Tabs */}
      <div className="bg-white border-b rounded-b-3xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Wybierz swój plan
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-6">
              Porównaj funkcje i wybierz plan, który najlepiej pasuje do Twojego
              biznesu
            </p>
            {/* Onboarding Instruction */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <div
                  className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-green-500 rounded-full animate-pulse"
                  style={{ animationDelay: "0.4s" }}
                ></div>
              </div>
              <p className="text-sm text-gray-700 font-medium">
                💡 <strong>Wskazówka:</strong> Kliknij na różne plany cenowe
                poniżej, aby zobaczyć pełne demo każdej wersji!
              </p>
            </div>
          </div>

          <div className="flex lg:flex-row flex-col space-y-8 lg:space-y-0 justify-center lg:gap-x-4">
            {pricingPlans.map((plan) => (
              <button
                key={plan.type}
                onClick={() => setActiveVersion(plan.type)}
                className={`relative px-8 py-4 rounded-lg border-2 transition-all duration-200 cursor-pointer transform hover:scale-105 ${
                  activeVersion === plan.type
                    ? "border-blue-500 bg-blue-50 shadow-lg scale-105"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-600 to-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                      <Crown className="w-3 h-3 mr-1" />
                      Najpopularniejszy
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-2">
                    <span className="text-3xl font-bold text-gray-900">
                      {plan.price} zł
                    </span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    {plan.description}
                  </p>
                  <div className="space-y-2 text-left">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-200">
                    <div className="flex items-center justify-center text-xs text-gray-500">
                      <div className="w-1 h-1 bg-gray-400 rounded-full mr-1"></div>
                      Kliknij aby zobaczyć demo
                      <div className="w-1 h-1 bg-gray-400 rounded-full ml-1"></div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Full Screen Demo Content */}
      <div className="min-h-screen">
        {activeVersion === "user" ? (
          // User Version - Full Screen
          <div className="min-h-screen bg-white rounded-3xl mt-6 overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b bg-white border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Wersja Premium 190 zł/miesiąc
                  </h3>
                  <p className="text-sm text-gray-500">
                    Klasyczny design z kolorami brandowymi i czystym layoutem
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 rounded-lg text-gray-400 hover:text-gray-500">
                    <Bell className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-lg text-gray-400 hover:text-gray-500">
                    <Settings className="w-5 h-5" />
                  </button>
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    A
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {userStats.map((stat, index) => (
                  <div
                    key={index}
                    className="rounded-lg p-6 bg-white shadow border"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">
                          {stat.title}
                        </p>
                        <p className="text-2xl font-bold text-gray-900">
                          {stat.value}
                        </p>
                      </div>
                      <div
                        className={`p-3 rounded-full ${
                          stat.trend === "up" ? "bg-green-100" : "bg-red-100"
                        }`}
                      >
                        <stat.icon
                          className={`w-6 h-6 ${
                            stat.trend === "up"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center">
                      {stat.trend === "up" ? (
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                      )}
                      <span
                        className={`text-sm ${
                          stat.trend === "up"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {stat.change}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">
                        vs wczoraj
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Weekly Reservations */}
                <div className="bg-white rounded-lg p-6 border shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Rezerwacje w tym tygodniu
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={userReservationData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="reservations" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Service Distribution */}
                <div className="bg-white rounded-lg p-6 border shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Rozkład usług
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={userServiceData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name} ${((percent || 0) * 100).toFixed(0)}%`
                        }
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {userServiceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent Reservations */}
              <div className="bg-white rounded-lg p-6 border shadow">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Ostatnie rezerwacje
                </h3>
                <div className="space-y-4">
                  {userReservations.map((reservation) => (
                    <div
                      key={reservation.id}
                      className="p-4 rounded-lg bg-gray-50"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                            {reservation.name.charAt(0)}
                          </div>
                          <div className="ml-4 min-w-0 flex-1">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {reservation.name}
                            </p>
                            <p className="text-sm text-gray-500 truncate">
                              {reservation.service} • {reservation.date}{" "}
                              {reservation.time}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                          <span className="text-sm font-medium text-gray-900">
                            {reservation.amount} zł
                          </span>
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                              reservation.status
                            )}`}
                          >
                            {getStatusIcon(reservation.status)}
                            <span className="ml-1">
                              {reservation.status === "confirmed"
                                ? "Potwierdzona"
                                : reservation.status === "pending"
                                ? "Oczekująca"
                                : "Anulowana"}
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Enterprise Version - Full Screen
          <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-green-50 rounded-3xl overflow-hidden mt-6">
            {/* Header */}
            <div className="p-6 border-b bg-gradient-to-r from-purple-100 to-green-100 border-purple-200  relative overflow-hidden">
              {/* Rocket Background Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                <Rocket className="w-full h-full text-purple-600" />
              </div>
              <div className="absolute bottom-0 left-0 w-24 h-24 opacity-10">
                <Zap className="w-full h-full text-green-600" />
              </div>

              <div className="flex justify-between items-center relative z-10">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 flex items-center">
                    <Rocket className="w-6 h-6 mr-2 text-purple-600" />
                    Wersja Enterprise - 390 zł/miesiąc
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
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {enterpriseStats.map((stat, index) => (
                  <div
                    key={index}
                    className="rounded-lg p-6 bg-gradient-to-br from-gray-100 to-purple-50 border border-purple-200 shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">
                          {stat.title}
                        </p>
                        <p className="text-2xl font-bold text-gray-800">
                          {stat.value}
                        </p>
                      </div>
                      <div
                        className={`p-3 rounded-full ${
                          stat.trend === "up" ? "bg-green-200" : "bg-purple-200"
                        }`}
                      >
                        <stat.icon
                          className={`w-6 h-6 ${
                            stat.trend === "up"
                              ? "text-green-600"
                              : "text-purple-600"
                          }`}
                        />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center">
                      {stat.trend === "up" ? (
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-purple-500 mr-1" />
                      )}
                      <span
                        className={`text-sm ${
                          stat.trend === "up"
                            ? "text-green-600"
                            : "text-purple-600"
                        }`}
                      >
                        {stat.change}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">
                        vs wczoraj
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Performance Radar Chart */}
                <div className="bg-gradient-to-br from-gray-100 to-purple-50 rounded-lg p-6 border border-purple-200 shadow">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-purple-600" />
                    Metryki wydajności
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={performanceData}>
                      <PolarGrid stroke="#8b5cf6" />
                      <PolarAngleAxis
                        dataKey="metric"
                        tick={{ fontSize: 12, fill: "#6b7280" }}
                      />
                      <PolarRadiusAxis
                        angle={90}
                        domain={[0, 100]}
                        tick={{ fontSize: 12, fill: "#6b7280" }}
                      />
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
                <div className="bg-gradient-to-br from-gray-100 to-green-50 rounded-lg p-6 border border-green-200 shadow">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Award className="w-5 h-5 mr-2 text-green-600" />
                    Premium usługi
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={enterpriseServiceData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name} ${((percent || 0) * 100).toFixed(0)}%`
                        }
                        outerRadius={100}
                        fill="#8b5cf6"
                        dataKey="value"
                      >
                        {enterpriseServiceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Revenue Trend */}
              <div className="bg-gradient-to-br from-gray-100 to-purple-50 rounded-lg p-6 border border-purple-200 shadow mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
                  Trend przychodów (tydzień)
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={enterpriseReservationData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 12, fill: "#6b7280" }}
                    />
                    <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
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
              <div className="bg-gradient-to-br from-gray-100 to-green-50 rounded-lg p-6 border border-green-200 shadow">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Star className="w-5 h-5 mr-2 text-green-600" />
                  VIP Rezerwacje
                </h3>
                <div className="space-y-4">
                  {enterpriseReservations.map((reservation) => (
                    <div
                      key={reservation.id}
                      className="p-4 rounded-lg bg-gradient-to-r from-purple-100 to-green-100"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="flex items-center">
                          <div className="min-w-10 h-10 bg-gradient-to-r from-purple-600 to-green-600 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                            {reservation.name.charAt(0)}
                          </div>
                          <div className="ml-4 min-w-0 flex-1">
                            <p className="text-sm font-medium text-gray-800 truncate">
                              {reservation.name}
                            </p>
                            <p className="text-sm text-gray-600 truncate">
                              {reservation.service} • {reservation.date}{" "}
                              {reservation.time}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                          <span className="text-sm font-medium text-gray-800">
                            {reservation.amount} zł
                          </span>
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                              reservation.status,
                              true
                            )}`}
                          >
                            {getStatusIcon(reservation.status)}
                            <span className="ml-1">
                              {reservation.status === "confirmed"
                                ? "Potwierdzona"
                                : reservation.status === "pending"
                                ? "Oczekująca"
                                : "Anulowana"}
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DemoPage;
