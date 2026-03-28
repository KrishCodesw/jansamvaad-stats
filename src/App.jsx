// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   PieChart,
//   Pie,
//   Cell,
//   AreaChart,
//   Area,
//   RadialBarChart,
//   RadialBar,
//   ScatterChart,
//   Scatter,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
//   ComposedChart,
//   Treemap,
//   FunnelChart,
//   Funnel,
//   LabelList,
// } from "recharts";
// import {
//   AlertTriangle,
//   Users,
//   Clock,
//   DollarSign,
//   TrendingUp,
//   TrendingDown,
//   MapPin,
//   Phone,
//   CheckCircle,
//   ArrowUp,
//   ArrowDown,
//   Skull,
//   Zap,
//   Droplets,
//   Car,
//   Building,
//   Heart,
//   Shield,
//   Wind,
//   Thermometer,
//   Activity,
//   FileText,
//   Target,
//   Gauge,
// } from "lucide-react";

// const App = () => {
//   const [currentView, setCurrentView] = useState(0);
//   const [animationKey, setAnimationKey] = useState(0);

//   // REAL DATA FROM RESEARCH - Pothole Deaths & Accidents (2020-2024)
//   const potholeData = [
//     { year: "2020", deaths: 1726, accidents: 4203, injuries: 3654 },
//     { year: "2021", deaths: 1696, accidents: 4156, injuries: 3598 },
//     { year: "2022", deaths: 1934, accidents: 4712, injuries: 4089 },
//     { year: "2023", deaths: 2213, accidents: 5389, injuries: 4672 },
//     { year: "2024", deaths: 1869, accidents: 4596, injuries: 3943 },
//   ];

//   // Real Traffic Congestion Data - TomTom Traffic Index 2024
//   const trafficData = [
//     {
//       city: "Kolkata",
//       timePerKm: 3.46,
//       hoursLost: 134,
//       globalRank: 1,
//       economicLoss: 28500,
//     },
//     {
//       city: "Bengaluru",
//       timePerKm: 3.37,
//       hoursLost: 117,
//       globalRank: 2,
//       economicLoss: 31200,
//     },
//     {
//       city: "Pune",
//       timePerKm: 3.34,
//       hoursLost: 108,
//       globalRank: 4,
//       economicLoss: 24800,
//     },
//     {
//       city: "Mumbai",
//       timePerKm: 3.31,
//       hoursLost: 101,
//       globalRank: 5,
//       economicLoss: 35600,
//     },
//     {
//       city: "Delhi",
//       timePerKm: 3.18,
//       hoursLost: 95,
//       globalRank: 8,
//       economicLoss: 25900,
//     },
//     {
//       city: "Hyderabad",
//       timePerKm: 3.15,
//       hoursLost: 89,
//       globalRank: 12,
//       economicLoss: 22400,
//     },
//     {
//       city: "Chennai",
//       timePerKm: 3.12,
//       hoursLost: 87,
//       globalRank: 15,
//       economicLoss: 21800,
//     },
//     {
//       city: "Jaipur",
//       timePerKm: 2.98,
//       hoursLost: 78,
//       globalRank: 22,
//       economicLoss: 18500,
//     },
//   ];

//   // Real Water Crisis Data - Multiple Sources
//   const waterCrisisData = [
//     {
//       city: "Chennai",
//       accessIssue: 17,
//       handPumps: 17,
//       tankerDependency: 14,
//       hoursPerDay: 2.1,
//     },
//     {
//       city: "Mumbai",
//       accessIssue: 12,
//       handPumps: 8,
//       tankerDependency: 11,
//       hoursPerDay: 5.37,
//     },
//     {
//       city: "Delhi",
//       accessIssue: 9,
//       handPumps: 6,
//       tankerDependency: 8,
//       hoursPerDay: 8.2,
//     },
//     {
//       city: "Bengaluru",
//       accessIssue: 11,
//       handPumps: 7,
//       tankerDependency: 9,
//       hoursPerDay: 4.8,
//     },
//     {
//       city: "Hyderabad",
//       accessIssue: 8,
//       handPumps: 5,
//       tankerDependency: 7,
//       hoursPerDay: 6.1,
//     },
//   ];

//   // Real Air Pollution Health Impact Data
//   const airPollutionData = [
//     {
//       city: "Delhi",
//       pm25: 89,
//       lifeExpectancyLoss: 8.2,
//       deathsPercent: 15,
//       respiratoryCases: 67000,
//     },
//     {
//       city: "Kolkata",
//       pm25: 76,
//       lifeExpectancyLoss: 6.8,
//       deathsPercent: 12,
//       respiratoryCases: 45000,
//     },
//     {
//       city: "Mumbai",
//       pm25: 58,
//       lifeExpectancyLoss: 4.9,
//       deathsPercent: 9,
//       respiratoryCases: 52000,
//     },
//     {
//       city: "Ahmedabad",
//       pm25: 72,
//       lifeExpectancyLoss: 6.2,
//       deathsPercent: 11,
//       respiratoryCases: 38000,
//     },
//     {
//       city: "Patna",
//       pm25: 95,
//       lifeExpectancyLoss: 8.9,
//       deathsPercent: 16,
//       respiratoryCases: 28000,
//     },
//   ];

//   // Real Civic Complaints Data - BBMP Bengaluru (126,974 complaints in 5.5 months)
//   const complaintCategories = [
//     {
//       category: "Roads & Infrastructure",
//       complaints: 38092,
//       resolved: 22455,
//       percentage: 30,
//     },
//     {
//       category: "Water Supply",
//       complaints: 25395,
//       resolved: 19546,
//       percentage: 20,
//     },
//     {
//       category: "Garbage Collection",
//       complaints: 22743,
//       resolved: 18194,
//       percentage: 18,
//     },
//     {
//       category: "Street Lights",
//       complaints: 15246,
//       resolved: 13721,
//       percentage: 12,
//     },
//     { category: "Drainage", complaints: 12697, resolved: 8888, percentage: 10 },
//     {
//       category: "Traffic & Parking",
//       complaints: 7620,
//       resolved: 5334,
//       percentage: 6,
//     },
//     { category: "Others", complaints: 5181, resolved: 3629, percentage: 4 },
//   ];

//   const colors = {
//     primary: "#2563EB",
//     secondary: "#059669",
//     danger: "#DC2626",
//     warning: "#D97706",
//     purple: "#7C3AED",
//     pink: "#DB2777",
//     orange: "#EA580C",
//     teal: "#0D9488",
//   };

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentView((prev) => (prev + 1) % 8);
//       setAnimationKey((prev) => prev + 1);
//     }, 10000);
//     return () => clearInterval(interval);
//   }, []);

//   const StatCard = ({
//     icon: Icon,
//     title,
//     value,
//     subtitle,
//     trend,
//     color = colors.primary,
//     source,
//   }) => (
//     <motion.div
//       initial={{ scale: 0.9, opacity: 0 }}
//       animate={{ scale: 1, opacity: 1 }}
//       className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 relative"
//     >
//       <div className="flex items-center justify-between mb-4">
//         <div
//           className={`p-3 rounded-xl`}
//           style={{ backgroundColor: `${color}20` }}
//         >
//           <Icon className="w-6 h-6" style={{ color }} />
//         </div>
//         {trend && (
//           <div
//             className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
//               trend > 0
//                 ? "bg-red-100 text-red-700"
//                 : "bg-green-100 text-green-700"
//             }`}
//           >
//             {trend > 0 ? (
//               <ArrowUp className="w-3 h-3" />
//             ) : (
//               <ArrowDown className="w-3 h-3" />
//             )}
//             {Math.abs(trend)}%
//           </div>
//         )}
//       </div>
//       <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
//       <p className="text-sm text-gray-600 font-medium">{title}</p>
//       {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
//       {source && (
//         <div className="absolute bottom-2 right-2">
//           <div className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded">
//             {source}
//           </div>
//         </div>
//       )}
//     </motion.div>
//   );

//   const views = [
//     // View 1: Pothole Crisis - Real Death Data
//     <div key="potholes" className="grid grid-cols-12 gap-6 h-full">
//       <div className="col-span-8">
//         <motion.div
//           key={`pothole-${animationKey}`}
//           initial={{ x: -50, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           className="bg-white rounded-2xl p-8 shadow-xl h-full"
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-2xl font-bold text-gray-900">
//               India's Pothole Crisis: Deaths & Accidents (2020-2024)
//             </h2>
//             <div className="text-sm text-gray-500">
//               Source: Ministry of Road Transport & Highways
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={400}>
//             <ComposedChart data={potholeData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//               <XAxis dataKey="year" />
//               <YAxis yAxisId="left" />
//               <YAxis yAxisId="right" orientation="right" />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: "white",
//                   border: "none",
//                   borderRadius: "12px",
//                   boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
//                 }}
//               />
//               <Legend />
//               <Bar
//                 yAxisId="left"
//                 dataKey="accidents"
//                 fill={colors.warning}
//                 name="Accidents"
//               />
//               <Bar
//                 yAxisId="left"
//                 dataKey="injuries"
//                 fill={colors.orange}
//                 name="Injuries"
//               />
//               <Line
//                 yAxisId="right"
//                 type="monotone"
//                 dataKey="deaths"
//                 stroke={colors.danger}
//                 strokeWidth={4}
//                 name="Deaths"
//               />
//             </ComposedChart>
//           </ResponsiveContainer>
//           <div className="mt-4 p-4 bg-red-50 rounded-lg">
//             <p className="text-sm text-red-800">
//               <strong>9,438 deaths</strong> in 5 years |{" "}
//               <strong>53% increase</strong> in fatalities |
//               <strong>Uttar Pradesh</strong> accounts for 54% of deaths
//             </p>
//           </div>
//         </motion.div>
//       </div>
//       <div className="col-span-4 space-y-4">
//         <StatCard
//           icon={Skull}
//           title="Total Deaths (2020-2024)"
//           value="9,438"
//           subtitle="53% increase over 5 years"
//           trend={53}
//           color={colors.danger}
//           source="Outlook India"
//         />
//         <StatCard
//           icon={AlertTriangle}
//           title="Total Accidents"
//           value="23,056"
//           subtitle="Across all states"
//           color={colors.warning}
//           source="Parliament Data"
//         />
//         <StatCard
//           icon={Activity}
//           title="Grievous Injuries"
//           value="9,670"
//           subtitle="Out of 19,956 total injuries"
//           color={colors.orange}
//           source="State Police Reports"
//         />
//         <StatCard
//           icon={MapPin}
//           title="Worst Affected State"
//           value="UP"
//           subtitle="5,127 deaths (54% of total)"
//           color={colors.purple}
//           source="MoRTH Data"
//         />
//       </div>
//     </div>,

//     // View 2: Traffic Congestion Economic Impact

//     // View 2: Traffic Congestion Economic Impact - UPDATED with Composed Chart
//     <div key="traffic" className="grid grid-cols-12 gap-6 h-full">
//       <div className="col-span-7">
//         <motion.div
//           key={`traffic-${animationKey}`}
//           initial={{ y: 50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           className="bg-white rounded-2xl p-8 shadow-xl h-full"
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-2xl font-bold text-gray-900">
//               Traffic Impact: Hours Lost vs Economic Damage
//             </h2>
//             <div className="text-sm text-gray-500">
//               Source: TomTom Traffic Index 2024
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={350}>
//             <ComposedChart
//               data={trafficData.sort((a, b) => a.globalRank - b.globalRank)}
//               margin={{ top: 20, right: 30, bottom: 20, left: 20 }}
//             >
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
//               <XAxis
//                 dataKey="city"
//                 angle={-45}
//                 textAnchor="end"
//                 height={80}
//                 tick={{ fontSize: 11 }}
//               />
//               <YAxis yAxisId="left" />
//               <YAxis yAxisId="right" orientation="right" />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: "white",
//                   border: "none",
//                   borderRadius: "12px",
//                   boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
//                 }}
//                 formatter={(value, name) => {
//                   if (name === "Hours Lost") return [`${value} hours`, name];
//                   if (name === "Economic Loss")
//                     return [`₹${value.toLocaleString()}`, name];
//                   return [value, name];
//                 }}
//                 labelFormatter={(label) => {
//                   const cityData = trafficData.find((d) => d.city === label);
//                   return `${label} (Global Rank #${cityData?.globalRank})`;
//                 }}
//               />
//               <Legend />

//               {/* Hours Lost as Bars */}
//               <Bar
//                 yAxisId="left"
//                 dataKey="hoursLost"
//                 fill={colors.warning}
//                 name="Hours Lost"
//                 radius={[4, 4, 0, 0]}
//               />

//               {/* Economic Loss as Line */}
//               <Line
//                 yAxisId="right"
//                 type="monotone"
//                 dataKey="economicLoss"
//                 stroke={colors.danger}
//                 strokeWidth={4}
//                 dot={{ fill: colors.danger, strokeWidth: 2, r: 6 }}
//                 name="Economic Loss (₹)"
//               />

//               {/* Global Rank as Area (inverted for visual effect) */}
//               <Area
//                 yAxisId="left"
//                 type="monotone"
//                 dataKey="globalRank"
//                 stroke={colors.purple}
//                 fill={colors.purple}
//                 fillOpacity={0.1}
//                 name="Global Rank"
//               />
//             </ComposedChart>
//           </ResponsiveContainer>

//           {/* Key Insights */}
//           <div className="mt-4 grid grid-cols-4 gap-3">
//             <div className="p-3 bg-red-50 rounded-lg text-center">
//               <p className="text-xs font-medium text-red-800">
//                 Worst Economic Hit
//               </p>
//               <p className="text-sm font-bold text-red-900">Mumbai</p>
//               <p className="text-xs text-red-700">₹35.6K per person</p>
//             </div>
//             <div className="p-3 bg-orange-50 rounded-lg text-center">
//               <p className="text-xs font-medium text-orange-800">
//                 Most Time Lost
//               </p>
//               <p className="text-sm font-bold text-orange-900">Kolkata</p>
//               <p className="text-xs text-orange-700">134 hours/year</p>
//             </div>
//             <div className="p-3 bg-blue-50 rounded-lg text-center">
//               <p className="text-xs font-medium text-blue-800">National Loss</p>
//               <p className="text-sm font-bold text-blue-900">₹1.47L Cr</p>
//               <p className="text-xs text-blue-700">Annual impact</p>
//             </div>
//             <div className="p-3 bg-purple-50 rounded-lg text-center">
//               <p className="text-xs font-medium text-purple-800">Avg Impact</p>
//               <p className="text-sm font-bold text-purple-900">130 hrs</p>
//               <p className="text-xs text-purple-700">Per person/year</p>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       <div className="col-span-5">
//         <motion.div
//           key={`traffic-rank-${animationKey}`}
//           initial={{ x: 50, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           className="bg-white rounded-2xl p-6 shadow-xl h-full"
//         >
//           <h3 className="text-lg font-bold text-gray-900 mb-4">
//             City Performance Matrix
//           </h3>

//           {/* Performance Grid */}
//           <div className="space-y-3">
//             {trafficData.map((city, index) => {
//               const performanceScore = 100 - city.globalRank * 2; // Simple scoring
//               return (
//                 <div
//                   key={index}
//                   className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
//                 >
//                   <div className="flex justify-between items-center mb-2">
//                     <div className="flex items-center gap-2">
//                       <h4 className="font-bold text-gray-900">{city.city}</h4>
//                       <span
//                         className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           city.globalRank <= 5
//                             ? "bg-red-100 text-red-700"
//                             : city.globalRank <= 15
//                               ? "bg-orange-100 text-orange-700"
//                               : "bg-green-100 text-green-700"
//                         }`}
//                       >
//                         #{city.globalRank}
//                       </span>
//                     </div>
//                     <div className="text-right">
//                       <div
//                         className={`text-xs font-medium ${
//                           performanceScore < 80
//                             ? "text-red-600"
//                             : performanceScore < 90
//                               ? "text-orange-600"
//                               : "text-green-600"
//                         }`}
//                       >
//                         {performanceScore}% Score
//                       </div>
//                     </div>
//                   </div>

//                   {/* Metrics Grid */}
//                   <div className="grid grid-cols-3 gap-2 text-xs">
//                     <div className="text-center p-2 bg-gray-50 rounded">
//                       <p className="text-gray-600">Time/km</p>
//                       <p className="font-bold text-gray-900">
//                         {city.timePerKm}m
//                       </p>
//                     </div>
//                     <div className="text-center p-2 bg-red-50 rounded">
//                       <p className="text-gray-600">Hours Lost</p>
//                       <p className="font-bold text-red-700">{city.hoursLost}</p>
//                     </div>
//                     <div className="text-center p-2 bg-green-50 rounded">
//                       <p className="text-gray-600">₹ Loss</p>
//                       <p className="font-bold text-green-700">
//                         {(city.economicLoss / 1000).toFixed(0)}K
//                       </p>
//                     </div>
//                   </div>

//                   {/* Progress Bar */}
//                   <div className="mt-2">
//                     <div className="w-full bg-gray-200 rounded-full h-2">
//                       <div
//                         className={`h-2 rounded-full ${
//                           city.globalRank <= 5
//                             ? "bg-red-500"
//                             : city.globalRank <= 15
//                               ? "bg-orange-500"
//                               : "bg-green-500"
//                         }`}
//                         style={{
//                           width: `${Math.max(10, 100 - city.globalRank * 3)}%`,
//                         }}
//                       ></div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </motion.div>
//       </div>
//     </div>,

//     // View 3: Water Crisis Reality
//     <div key="water" className="grid grid-cols-12 gap-6 h-full">
//       <div className="col-span-8">
//         <motion.div
//           key={`water-${animationKey}`}
//           initial={{ scale: 0.9, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           className="bg-white rounded-2xl p-8 shadow-xl h-full"
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-2xl font-bold text-gray-900">
//               Urban Water Crisis: Access & Supply Hours
//             </h2>
//             <div className="text-sm text-gray-500">
//               Source: Brown University CIUG Study
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={400}>
//             <ComposedChart data={waterCrisisData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="city" />
//               <YAxis yAxisId="left" />
//               <YAxis yAxisId="right" orientation="right" />
//               <Tooltip />
//               <Legend />
//               <Bar
//                 yAxisId="left"
//                 dataKey="accessIssue"
//                 fill={colors.danger}
//                 name="Access Issues %"
//               />
//               <Bar
//                 yAxisId="left"
//                 dataKey="tankerDependency"
//                 fill={colors.warning}
//                 name="Tanker Dependency %"
//               />
//               <Line
//                 yAxisId="right"
//                 type="monotone"
//                 dataKey="hoursPerDay"
//                 stroke={colors.primary}
//                 strokeWidth={3}
//                 name="Supply Hours/Day"
//               />
//             </ComposedChart>
//           </ResponsiveContainer>
//           <div className="mt-4 grid grid-cols-3 gap-4">
//             <div className="p-3 bg-red-50 rounded-lg text-center">
//               <p className="text-sm font-medium text-red-800">
//                 Chennai (Worst)
//               </p>
//               <p className="text-lg font-bold text-red-900">
//                 17% Access Issues
//               </p>
//             </div>
//             <div className="p-3 bg-blue-50 rounded-lg text-center">
//               <p className="text-sm font-medium text-blue-800">Mumbai Supply</p>
//               <p className="text-lg font-bold text-blue-900">5.37 hrs/day</p>
//             </div>
//             <div className="p-3 bg-orange-50 rounded-lg text-center">
//               <p className="text-sm font-medium text-orange-800">
//                 Only 4% Mumbai
//               </p>
//               <p className="text-lg font-bold text-orange-900">24/7 Supply</p>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//       <div className="col-span-4 space-y-4">
//         <StatCard
//           icon={Droplets}
//           title="Cities Facing Water Stress"
//           value="40%"
//           subtitle="By 2030 (NITI Aayog)"
//           color={colors.danger}
//           source="NITI Aayog"
//         />
//         <StatCard
//           icon={Clock}
//           title="Mumbai Average Supply"
//           value="5.37 hrs"
//           subtitle="Per day in 2024"
//           color={colors.warning}
//           source="Praja Foundation"
//         />
//         <StatCard
//           icon={Users}
//           title="Slum Water Supply"
//           value="45 LPCD"
//           subtitle="vs 135 LPCD non-slums"
//           color={colors.orange}
//           source="Mumbai Study"
//         />
//         <StatCard
//           icon={TrendingUp}
//           title="Water Complaints Rise"
//           value="88%"
//           subtitle="Increase in past decade"
//           trend={88}
//           color={colors.purple}
//           source="RTI Data"
//         />
//       </div>
//     </div>,

//     // View 4: Air Pollution Health Crisis
//     <div key="pollution" className="grid grid-cols-12 gap-6 h-full">
//       <div className="col-span-7">
//         <motion.div
//           key={`pollution-${animationKey}`}
//           initial={{ y: -50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           className="bg-white rounded-2xl p-8 shadow-xl h-full"
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-2xl font-bold text-gray-900">
//               Air Pollution: Life Expectancy Loss
//             </h2>
//             <div className="text-sm text-gray-500">
//               Source: Global Burden of Disease Study
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={350}>
//             <AreaChart data={airPollutionData}>
//               <defs>
//                 <linearGradient id="pm25" x1="0" y1="0" x2="0" y2="1">
//                   <stop
//                     offset="5%"
//                     stopColor={colors.danger}
//                     stopOpacity={0.3}
//                   />
//                   <stop
//                     offset="95%"
//                     stopColor={colors.danger}
//                     stopOpacity={0}
//                   />
//                 </linearGradient>
//                 <linearGradient id="lifeExpectancy" x1="0" y1="0" x2="0" y2="1">
//                   <stop
//                     offset="5%"
//                     stopColor={colors.purple}
//                     stopOpacity={0.3}
//                   />
//                   <stop
//                     offset="95%"
//                     stopColor={colors.purple}
//                     stopOpacity={0}
//                   />
//                 </linearGradient>
//               </defs>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="city" />
//               <YAxis yAxisId="left" />
//               <YAxis yAxisId="right" orientation="right" />
//               <Tooltip />
//               <Area
//                 yAxisId="left"
//                 type="monotone"
//                 dataKey="pm25"
//                 stroke={colors.danger}
//                 fillOpacity={1}
//                 fill="url(#pm25)"
//                 name="PM2.5 (μg/m³)"
//               />
//               <Area
//                 yAxisId="right"
//                 type="monotone"
//                 dataKey="lifeExpectancyLoss"
//                 stroke={colors.purple}
//                 fillOpacity={1}
//                 fill="url(#lifeExpectancy)"
//                 name="Life Expectancy Loss (years)"
//               />
//             </AreaChart>
//           </ResponsiveContainer>
//           <div className="mt-4 p-4 bg-red-50 rounded-lg">
//             <p className="text-sm text-red-800">
//               <strong>Delhi:</strong> 15% of deaths linked to air pollution |{" "}
//               <strong>200,000</strong> respiratory cases in 3 years
//             </p>
//           </div>
//         </motion.div>
//       </div>
//       <div className="col-span-5">
//         <motion.div
//           key={`pollution-stats-${animationKey}`}
//           initial={{ x: 50, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           className="bg-white rounded-2xl p-6 shadow-xl h-full"
//         >
//           <h3 className="text-lg font-bold text-gray-900 mb-4">
//             Health Impact by City
//           </h3>
//           <div className="space-y-4">
//             {airPollutionData.map((city, index) => (
//               <div
//                 key={index}
//                 className="p-4 border border-gray-200 rounded-lg"
//               >
//                 <div className="flex justify-between items-center mb-2">
//                   <h4 className="font-bold text-gray-900">{city.city}</h4>
//                   <span
//                     className={`px-2 py-1 rounded text-xs font-medium ${
//                       city.pm25 > 80
//                         ? "bg-red-100 text-red-700"
//                         : city.pm25 > 60
//                           ? "bg-orange-100 text-orange-700"
//                           : "bg-yellow-100 text-yellow-700"
//                     }`}
//                   >
//                     {city.pm25} μg/m³
//                   </span>
//                 </div>
//                 <div className="grid grid-cols-2 gap-2 text-sm">
//                   <div>
//                     <p className="text-gray-600">Life Lost</p>
//                     <p className="font-bold text-red-600">
//                       {city.lifeExpectancyLoss} years
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-gray-600">Deaths %</p>
//                     <p className="font-bold text-purple-600">
//                       {city.deathsPercent}%
//                     </p>
//                   </div>
//                 </div>
//                 <div className="mt-2">
//                   <p className="text-gray-600 text-xs">Respiratory Cases</p>
//                   <p className="font-bold text-blue-600">
//                     {city.respiratoryCases.toLocaleString()}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </div>,

//     // View 5: Civic Complaints Analysis - Real BBMP Data
//     <div key="complaints" className="grid grid-cols-12 gap-6 h-full">
//       <div className="col-span-8">
//         <motion.div
//           key={`complaints-${animationKey}`}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="bg-white rounded-2xl p-8 shadow-xl h-full"
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2 className="text-2xl font-bold text-gray-900">
//               Bengaluru Civic Complaints (126,974 in 5.5 months)
//             </h2>
//             <div className="text-sm text-gray-500">
//               Source: BBMP OpenCity Data
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={400}>
//             <Treemap
//               data={complaintCategories}
//               dataKey="complaints"
//               aspectRatio={4 / 3}
//               stroke="#fff"
//               fill={colors.primary}
//               content={({
//                 root,
//                 depth,
//                 x,
//                 y,
//                 width,
//                 height,
//                 index,
//                 payload,
//                 colors: rechartsColors,
//               }) => {
//                 return (
//                   <g>
//                     <rect
//                       x={x}
//                       y={y}
//                       width={width}
//                       height={height}
//                       style={{
//                         fill:
//                           depth < 2
//                             ? rechartsColors[
//                                 Math.floor(index % rechartsColors.length)
//                               ]
//                             : "none",
//                         stroke: "#fff",
//                         strokeWidth: 2 / (depth + 1e-10),
//                         strokeOpacity: 1 / (depth + 1e-10),
//                       }}
//                     />
//                     {depth === 1 ? (
//                       <text
//                         x={x + width / 2}
//                         y={y + height / 2}
//                         textAnchor="middle"
//                         fill="#fff"
//                         fontSize={12}
//                       >
//                         <tspan x={x + width / 2} dy="0">
//                           {payload.category}
//                         </tspan>
//                         <tspan x={x + width / 2} dy="15">
//                           {payload.complaints.toLocaleString()}
//                         </tspan>
//                         <tspan x={x + width / 2} dy="15">
//                           {(
//                             (payload.resolved / payload.complaints) *
//                             100
//                           ).toFixed(0)}
//                           % resolved
//                         </tspan>
//                       </text>
//                     ) : null}
//                   </g>
//                 );
//               }}
//             />
//           </ResponsiveContainer>
//         </motion.div>
//       </div>
//       <div className="col-span-4 space-y-4">
//         <StatCard
//           icon={FileText}
//           title="Total Complaints"
//           value="126,974"
//           subtitle="In just 5.5 months (2025)"
//           color={colors.primary}
//           source="BBMP Data"
//         />
//         <StatCard
//           icon={CheckCircle}
//           title="Overall Resolution Rate"
//           value="72%"
//           subtitle="91,767 complaints resolved"
//           color={colors.secondary}
//           source="OpenCity Analysis"
//         />
//       </div>
//     </div>,
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 p-8">
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={currentView}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           {views[currentView]}
//         </motion.div>
//       </AnimatePresence>
//     </div>
//   );
// };

// export default App;

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   PieChart,
//   Pie,
//   Cell,
//   AreaChart,
//   Area,
//   RadialBarChart,
//   RadialBar,
//   ScatterChart,
//   Scatter,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
//   ComposedChart,
//   Treemap,
//   FunnelChart,
//   Funnel,
//   LabelList,
// } from "recharts";
// import {
//   AlertTriangle,
//   Users,
//   Clock,
//   DollarSign,
//   TrendingUp,
//   TrendingDown,
//   MapPin,
//   Phone,
//   CheckCircle,
//   ArrowUp,
//   ArrowDown,
//   Skull,
//   Zap,
//   Droplets,
//   Car,
//   Building,
//   Heart,
//   Shield,
//   Wind,
//   Thermometer,
//   Activity,
//   FileText,
//   Target,
//   Gauge,
// } from "lucide-react";

// const App = () => {
//   const [currentView, setCurrentView] = useState(0);
//   const [animationKey, setAnimationKey] = useState(0);

//   // REAL DATA FROM RESEARCH - Pothole Deaths & Accidents (2020-2024)
//   const potholeData = [
//     { year: "2020", deaths: 1726, accidents: 4203, injuries: 3654 },
//     { year: "2021", deaths: 1696, accidents: 4156, injuries: 3598 },
//     { year: "2022", deaths: 1934, accidents: 4712, injuries: 4089 },
//     { year: "2023", deaths: 2213, accidents: 5389, injuries: 4672 },
//     { year: "2024", deaths: 1869, accidents: 4596, injuries: 3943 },
//   ];

//   // Real Traffic Congestion Data - TomTom Traffic Index 2024
//   const trafficData = [
//     {
//       city: "Kolkata",
//       timePerKm: 3.46,
//       hoursLost: 134,
//       globalRank: 1,
//       economicLoss: 28500,
//     },
//     {
//       city: "Bengaluru",
//       timePerKm: 3.37,
//       hoursLost: 117,
//       globalRank: 2,
//       economicLoss: 31200,
//     },
//     {
//       city: "Pune",
//       timePerKm: 3.34,
//       hoursLost: 108,
//       globalRank: 4,
//       economicLoss: 24800,
//     },
//     {
//       city: "Mumbai",
//       timePerKm: 3.31,
//       hoursLost: 101,
//       globalRank: 5,
//       economicLoss: 35600,
//     },
//     {
//       city: "Delhi",
//       timePerKm: 3.18,
//       hoursLost: 95,
//       globalRank: 8,
//       economicLoss: 25900,
//     },
//     {
//       city: "Hyderabad",
//       timePerKm: 3.15,
//       hoursLost: 89,
//       globalRank: 12,
//       economicLoss: 22400,
//     },
//     {
//       city: "Chennai",
//       timePerKm: 3.12,
//       hoursLost: 87,
//       globalRank: 15,
//       economicLoss: 21800,
//     },
//     {
//       city: "Jaipur",
//       timePerKm: 2.98,
//       hoursLost: 78,
//       globalRank: 22,
//       economicLoss: 18500,
//     },
//   ];

//   // Real Water Crisis Data - Multiple Sources
//   const waterCrisisData = [
//     {
//       city: "Chennai",
//       accessIssue: 17,
//       handPumps: 17,
//       tankerDependency: 14,
//       hoursPerDay: 2.1,
//     },
//     {
//       city: "Mumbai",
//       accessIssue: 12,
//       handPumps: 8,
//       tankerDependency: 11,
//       hoursPerDay: 5.37,
//     },
//     {
//       city: "Delhi",
//       accessIssue: 9,
//       handPumps: 6,
//       tankerDependency: 8,
//       hoursPerDay: 8.2,
//     },
//     {
//       city: "Bengaluru",
//       accessIssue: 11,
//       handPumps: 7,
//       tankerDependency: 9,
//       hoursPerDay: 4.8,
//     },
//     {
//       city: "Hyderabad",
//       accessIssue: 8,
//       handPumps: 5,
//       tankerDependency: 7,
//       hoursPerDay: 6.1,
//     },
//   ];

//   // Real Air Pollution Health Impact Data
//   const airPollutionData = [
//     {
//       city: "Delhi",
//       pm25: 89,
//       lifeExpectancyLoss: 8.2,
//       deathsPercent: 15,
//       respiratoryCases: 67000,
//     },
//     {
//       city: "Kolkata",
//       pm25: 76,
//       lifeExpectancyLoss: 6.8,
//       deathsPercent: 12,
//       respiratoryCases: 45000,
//     },
//     {
//       city: "Mumbai",
//       pm25: 58,
//       lifeExpectancyLoss: 4.9,
//       deathsPercent: 9,
//       respiratoryCases: 52000,
//     },
//     {
//       city: "Ahmedabad",
//       pm25: 72,
//       lifeExpectancyLoss: 6.2,
//       deathsPercent: 11,
//       respiratoryCases: 38000,
//     },
//     {
//       city: "Patna",
//       pm25: 95,
//       lifeExpectancyLoss: 8.9,
//       deathsPercent: 16,
//       respiratoryCases: 28000,
//     },
//   ];

//   // Real Civic Complaints Data - BBMP Bengaluru (126,974 complaints in 5.5 months)
//   const complaintCategories = [
//     {
//       category: "Roads & Infrastructure",
//       complaints: 38092,
//       resolved: 22455,
//       percentage: 30,
//     },
//     {
//       category: "Water Supply",
//       complaints: 25395,
//       resolved: 19546,
//       percentage: 20,
//     },
//     {
//       category: "Garbage Collection",
//       complaints: 22743,
//       resolved: 18194,
//       percentage: 18,
//     },
//     {
//       category: "Street Lights",
//       complaints: 15246,
//       resolved: 13721,
//       percentage: 12,
//     },
//     { category: "Drainage", complaints: 12697, resolved: 8888, percentage: 10 },
//     {
//       category: "Traffic & Parking",
//       complaints: 7620,
//       resolved: 5334,
//       percentage: 6,
//     },
//     { category: "Others", complaints: 5181, resolved: 3629, percentage: 4 },
//   ];

//   // Minimal, professional color palette
//   const colors = {
//     primary: "#1f2937", // Dark gray
//     secondary: "#374151", // Medium gray
//     danger: "#dc2626", // Clean red
//     warning: "#f59e0b", // Amber
//     success: "#059669", // Emerald
//     purple: "#7c3aed", // Violet
//     blue: "#2563eb", // Blue
//     teal: "#0d9488", // Teal
//     background: "#f8fafc", // Very light gray
//     cardBg: "#ffffff", // Pure white
//     border: "#e5e7eb", // Light border
//     text: "#111827", // Almost black
//     textSecondary: "#6b7280", // Medium gray text
//   };

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentView((prev) => (prev + 1) % 5);
//       setAnimationKey((prev) => prev + 1);
//     }, 10000);
//     return () => clearInterval(interval);
//   }, []);

//   const StatCard = ({
//     icon: Icon,
//     title,
//     value,
//     subtitle,
//     trend,
//     color = colors.primary,
//     source,
//   }) => (
//     <motion.div
//       initial={{ scale: 0.98, opacity: 0 }}
//       animate={{ scale: 1, opacity: 1 }}
//       className="bg-white rounded-lg p-6 border border-gray-100 relative"
//       style={{
//         backgroundColor: colors.cardBg,
//         borderColor: colors.border,
//         boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
//       }}
//     >
//       <div className="flex items-start justify-between mb-4">
//         <div
//           className="p-2 rounded-md"
//           style={{ backgroundColor: `${color}08` }}
//         >
//           <Icon className="w-5 h-5" style={{ color }} />
//         </div>
//         {trend && (
//           <div
//             className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${
//               trend > 0 ? "text-red-600" : "text-green-600"
//             }`}
//             style={{
//               backgroundColor: trend > 0 ? "#fef2f2" : "#f0fdf4",
//             }}
//           >
//             {trend > 0 ? (
//               <ArrowUp className="w-3 h-3" />
//             ) : (
//               <ArrowDown className="w-3 h-3" />
//             )}
//             {Math.abs(trend)}%
//           </div>
//         )}
//       </div>

//       <h3
//         className="text-2xl font-semibold mb-1"
//         style={{ color: colors.text }}
//       >
//         {value}
//       </h3>
//       <p
//         className="text-sm font-medium mb-1"
//         style={{ color: colors.textSecondary }}
//       >
//         {title}
//       </p>
//       {subtitle && (
//         <p className="text-xs" style={{ color: colors.textSecondary }}>
//           {subtitle}
//         </p>
//       )}

//       {source && (
//         <div className="absolute bottom-3 right-3">
//           <div
//             className="text-xs px-2 py-1 rounded"
//             style={{
//               backgroundColor: colors.background,
//               color: colors.textSecondary,
//             }}
//           >
//             {source}
//           </div>
//         </div>
//       )}
//     </motion.div>
//   );

//   const views = [
//     // View 1: Pothole Crisis - Real Death Data
//     <div key="potholes" className="grid grid-cols-12 gap-6 h-full">
//       <div className="col-span-8">
//         <motion.div
//           key={`pothole-${animationKey}`}
//           initial={{ x: -50, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           className="bg-white rounded-lg p-8 h-full border"
//           style={{
//             backgroundColor: colors.cardBg,
//             borderColor: colors.border,
//             boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
//           }}
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2
//               className="text-2xl font-semibold"
//               style={{ color: colors.text }}
//             >
//               India's Pothole Crisis: Deaths & Accidents (2020-2024)
//             </h2>
//             <div className="text-sm" style={{ color: colors.textSecondary }}>
//               Source: Ministry of Road Transport & Highways
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={400}>
//             <ComposedChart data={potholeData}>
//               <CartesianGrid strokeDasharray="3 3" stroke={colors.border} />
//               <XAxis
//                 dataKey="year"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <YAxis
//                 yAxisId="left"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <YAxis
//                 yAxisId="right"
//                 orientation="right"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: colors.cardBg,
//                   border: `1px solid ${colors.border}`,
//                   borderRadius: "8px",
//                   color: colors.text,
//                   boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
//                 }}
//               />
//               <Legend />
//               <Bar
//                 yAxisId="left"
//                 dataKey="accidents"
//                 fill={colors.warning}
//                 name="Accidents"
//                 radius={[2, 2, 0, 0]}
//               />
//               <Bar
//                 yAxisId="left"
//                 dataKey="injuries"
//                 fill={colors.blue}
//                 name="Injuries"
//                 radius={[2, 2, 0, 0]}
//               />
//               <Line
//                 yAxisId="right"
//                 type="monotone"
//                 dataKey="deaths"
//                 stroke={colors.danger}
//                 strokeWidth={3}
//                 name="Deaths"
//                 dot={{ fill: colors.danger, r: 4 }}
//               />
//             </ComposedChart>
//           </ResponsiveContainer>
//           <div
//             className="mt-4 p-4 rounded-md"
//             style={{ backgroundColor: "#fef2f2" }}
//           >
//             <p className="text-sm" style={{ color: colors.danger }}>
//               <strong>9,438 deaths</strong> in 5 years |{" "}
//               <strong>53% increase</strong> in fatalities |
//               <strong>Uttar Pradesh</strong> accounts for 54% of deaths
//             </p>
//           </div>
//         </motion.div>
//       </div>
//       <div className="col-span-4 space-y-4">
//         <StatCard
//           icon={Skull}
//           title="Total Deaths (2020-2024)"
//           value="9,438"
//           subtitle="53% increase over 5 years"
//           trend={53}
//           color={colors.danger}
//           source="Outlook India"
//         />
//         <StatCard
//           icon={AlertTriangle}
//           title="Total Accidents"
//           value="23,056"
//           subtitle="Across all states"
//           color={colors.warning}
//           source="Parliament Data"
//         />
//         <StatCard
//           icon={Activity}
//           title="Grievous Injuries"
//           value="9,670"
//           subtitle="Out of 19,956 total injuries"
//           color={colors.blue}
//           source="State Police Reports"
//         />
//         <StatCard
//           icon={MapPin}
//           title="Worst Affected State"
//           value="UP"
//           subtitle="5,127 deaths (54% of total)"
//           color={colors.purple}
//           source="MoRTH Data"
//         />
//       </div>
//     </div>,

//     // View 2: Traffic Congestion Economic Impact
//     <div key="traffic" className="grid grid-cols-12 gap-6 h-full">
//       <div className="col-span-7">
//         <motion.div
//           key={`traffic-${animationKey}`}
//           initial={{ y: 50, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           className="bg-white rounded-lg p-8 h-full border"
//           style={{
//             backgroundColor: colors.cardBg,
//             borderColor: colors.border,
//             boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
//           }}
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2
//               className="text-2xl font-semibold"
//               style={{ color: colors.text }}
//             >
//               Traffic Impact: Hours Lost vs Economic Damage
//             </h2>
//             <div className="text-sm" style={{ color: colors.textSecondary }}>
//               Source: TomTom Traffic Index 2024
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={350}>
//             <ComposedChart
//               data={trafficData.sort((a, b) => a.globalRank - b.globalRank)}
//               margin={{ top: 20, right: 30, bottom: 20, left: 20 }}
//             >
//               <CartesianGrid strokeDasharray="3 3" stroke={colors.border} />
//               <XAxis
//                 dataKey="city"
//                 angle={-45}
//                 textAnchor="end"
//                 height={80}
//                 tick={{ fontSize: 11, fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <YAxis
//                 yAxisId="left"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <YAxis
//                 yAxisId="right"
//                 orientation="right"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: colors.cardBg,
//                   border: `1px solid ${colors.border}`,
//                   borderRadius: "8px",
//                   color: colors.text,
//                   boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
//                 }}
//                 formatter={(value, name) => {
//                   if (name === "Hours Lost") return [`${value} hours`, name];
//                   if (name === "Economic Loss")
//                     return [`₹${value.toLocaleString()}`, name];
//                   return [value, name];
//                 }}
//                 labelFormatter={(label) => {
//                   const cityData = trafficData.find((d) => d.city === label);
//                   return `${label} (Global Rank #${cityData?.globalRank})`;
//                 }}
//               />
//               <Legend />

//               <Bar
//                 yAxisId="left"
//                 dataKey="hoursLost"
//                 fill={colors.warning}
//                 name="Hours Lost"
//                 radius={[3, 3, 0, 0]}
//               />

//               <Line
//                 yAxisId="right"
//                 type="monotone"
//                 dataKey="economicLoss"
//                 stroke={colors.danger}
//                 strokeWidth={3}
//                 dot={{ fill: colors.danger, strokeWidth: 2, r: 4 }}
//                 name="Economic Loss (₹)"
//               />

//               <Area
//                 yAxisId="left"
//                 type="monotone"
//                 dataKey="globalRank"
//                 stroke={colors.purple}
//                 fill={colors.purple}
//                 fillOpacity={0.1}
//                 name="Global Rank"
//               />
//             </ComposedChart>
//           </ResponsiveContainer>

//           <div className="mt-4 grid grid-cols-4 gap-3">
//             <div
//               className="p-3 rounded-md text-center"
//               style={{ backgroundColor: "#fef2f2" }}
//             >
//               <p
//                 className="text-xs font-medium"
//                 style={{ color: colors.danger }}
//               >
//                 Worst Economic Hit
//               </p>
//               <p
//                 className="text-sm font-semibold"
//                 style={{ color: colors.text }}
//               >
//                 Mumbai
//               </p>
//               <p className="text-xs" style={{ color: colors.textSecondary }}>
//                 ₹35.6K per person
//               </p>
//             </div>
//             <div
//               className="p-3 rounded-md text-center"
//               style={{ backgroundColor: "#fffbeb" }}
//             >
//               <p
//                 className="text-xs font-medium"
//                 style={{ color: colors.warning }}
//               >
//                 Most Time Lost
//               </p>
//               <p
//                 className="text-sm font-semibold"
//                 style={{ color: colors.text }}
//               >
//                 Kolkata
//               </p>
//               <p className="text-xs" style={{ color: colors.textSecondary }}>
//                 134 hours/year
//               </p>
//             </div>
//             <div
//               className="p-3 rounded-md text-center"
//               style={{ backgroundColor: "#eff6ff" }}
//             >
//               <p className="text-xs font-medium" style={{ color: colors.blue }}>
//                 National Loss
//               </p>
//               <p
//                 className="text-sm font-semibold"
//                 style={{ color: colors.text }}
//               >
//                 ₹1.47L Cr
//               </p>
//               <p className="text-xs" style={{ color: colors.textSecondary }}>
//                 Annual impact
//               </p>
//             </div>
//             <div
//               className="p-3 rounded-md text-center"
//               style={{ backgroundColor: "#f3f4f6" }}
//             >
//               <p
//                 className="text-xs font-medium"
//                 style={{ color: colors.purple }}
//               >
//                 Avg Impact
//               </p>
//               <p
//                 className="text-sm font-semibold"
//                 style={{ color: colors.text }}
//               >
//                 130 hrs
//               </p>
//               <p className="text-xs" style={{ color: colors.textSecondary }}>
//                 Per person/year
//               </p>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       <div className="col-span-5">
//         <motion.div
//           key={`traffic-rank-${animationKey}`}
//           initial={{ x: 50, opacity: 0 }}
//           animate={{ x: 0, opacity: 1 }}
//           className="bg-white rounded-lg p-6 h-full border"
//           style={{
//             backgroundColor: colors.cardBg,
//             borderColor: colors.border,
//             boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
//           }}
//         >
//           <h3
//             className="text-lg font-semibold mb-4"
//             style={{ color: colors.text }}
//           >
//             City Performance Matrix
//           </h3>

//           <div className="space-y-3">
//             {trafficData.map((city, index) => {
//               const performanceScore = 100 - city.globalRank * 2;
//               return (
//                 <div
//                   key={index}
//                   className="p-4 border rounded-md hover:shadow-sm transition-shadow"
//                   style={{ borderColor: colors.border }}
//                 >
//                   <div className="flex justify-between items-center mb-2">
//                     <div className="flex items-center gap-2">
//                       <h4
//                         className="font-semibold"
//                         style={{ color: colors.text }}
//                       >
//                         {city.city}
//                       </h4>
//                       <span
//                         className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           city.globalRank <= 5
//                             ? "text-red-700"
//                             : city.globalRank <= 15
//                               ? "text-orange-700"
//                               : "text-green-700"
//                         }`}
//                         style={{
//                           backgroundColor:
//                             city.globalRank <= 5
//                               ? "#fef2f2"
//                               : city.globalRank <= 15
//                                 ? "#fffbeb"
//                                 : "#f0fdf4",
//                         }}
//                       >
//                         #{city.globalRank}
//                       </span>
//                     </div>
//                     <div className="text-right">
//                       <div
//                         className={`text-xs font-medium ${
//                           performanceScore < 80
//                             ? "text-red-600"
//                             : performanceScore < 90
//                               ? "text-orange-600"
//                               : "text-green-600"
//                         }`}
//                       >
//                         {performanceScore}% Score
//                       </div>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-3 gap-2 text-xs">
//                     <div
//                       className="text-center p-2 rounded"
//                       style={{ backgroundColor: colors.background }}
//                     >
//                       <p style={{ color: colors.textSecondary }}>Time/km</p>
//                       <p
//                         className="font-semibold"
//                         style={{ color: colors.text }}
//                       >
//                         {city.timePerKm}m
//                       </p>
//                     </div>
//                     <div
//                       className="text-center p-2 rounded"
//                       style={{ backgroundColor: "#fef2f2" }}
//                     >
//                       <p style={{ color: colors.textSecondary }}>Hours Lost</p>
//                       <p
//                         className="font-semibold"
//                         style={{ color: colors.danger }}
//                       >
//                         {city.hoursLost}
//                       </p>
//                     </div>
//                     <div
//                       className="text-center p-2 rounded"
//                       style={{ backgroundColor: "#f0fdf4" }}
//                     >
//                       <p style={{ color: colors.textSecondary }}>₹ Loss</p>
//                       <p
//                         className="font-semibold"
//                         style={{ color: colors.success }}
//                       >
//                         {(city.economicLoss / 1000).toFixed(0)}K
//                       </p>
//                     </div>
//                   </div>

//                   <div className="mt-2">
//                     <div
//                       className="w-full rounded-full h-2"
//                       style={{ backgroundColor: colors.background }}
//                     >
//                       <div
//                         className={`h-2 rounded-full ${
//                           city.globalRank <= 5
//                             ? "bg-red-500"
//                             : city.globalRank <= 15
//                               ? "bg-orange-500"
//                               : "bg-green-500"
//                         }`}
//                         style={{
//                           width: `${Math.max(10, 100 - city.globalRank * 3)}%`,
//                         }}
//                       ></div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </motion.div>
//       </div>
//     </div>,

//     // View 3: Water Crisis Reality
//     <div key="water" className="grid grid-cols-12 gap-6 h-full">
//       <div className="col-span-8">
//         <motion.div
//           key={`water-${animationKey}`}
//           initial={{ scale: 0.9, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           className="bg-white rounded-lg p-8 h-full border"
//           style={{
//             backgroundColor: colors.cardBg,
//             borderColor: colors.border,
//             boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
//           }}
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2
//               className="text-2xl font-semibold"
//               style={{ color: colors.text }}
//             >
//               Urban Water Crisis: Access & Supply Hours
//             </h2>
//             <div className="text-sm" style={{ color: colors.textSecondary }}>
//               Source: Brown University CIUG Study
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={400}>
//             <ComposedChart data={waterCrisisData}>
//               <CartesianGrid strokeDasharray="3 3" stroke={colors.border} />
//               <XAxis
//                 dataKey="city"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <YAxis
//                 yAxisId="left"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <YAxis
//                 yAxisId="right"
//                 orientation="right"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: colors.cardBg,
//                   border: `1px solid ${colors.border}`,
//                   borderRadius: "8px",
//                   color: colors.text,
//                   boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
//                 }}
//               />
//               <Legend />
//               <Bar
//                 yAxisId="left"
//                 dataKey="accessIssue"
//                 fill={colors.danger}
//                 name="Access Issues %"
//                 radius={[2, 2, 0, 0]}
//               />
//               <Bar
//                 yAxisId="left"
//                 dataKey="tankerDependency"
//                 fill={colors.warning}
//                 name="Tanker Dependency %"
//                 radius={[2, 2, 0, 0]}
//               />
//               <Line
//                 yAxisId="right"
//                 type="monotone"
//                 dataKey="hoursPerDay"
//                 stroke={colors.teal}
//                 strokeWidth={3}
//                 name="Supply Hours/Day"
//                 dot={{ fill: colors.teal, r: 4 }}
//               />
//             </ComposedChart>
//           </ResponsiveContainer>
//           <div className="mt-4 grid grid-cols-3 gap-4">
//             <div
//               className="p-3 rounded-md text-center"
//               style={{ backgroundColor: "#fef2f2" }}
//             >
//               <p
//                 className="text-sm font-medium"
//                 style={{ color: colors.danger }}
//               >
//                 Chennai (Worst)
//               </p>
//               <p
//                 className="text-lg font-semibold"
//                 style={{ color: colors.text }}
//               >
//                 17% Access Issues
//               </p>
//             </div>
//             <div
//               className="p-3 rounded-md text-center"
//               style={{ backgroundColor: "#f0fdfa" }}
//             >
//               <p className="text-sm font-medium" style={{ color: colors.teal }}>
//                 Mumbai Supply
//               </p>
//               <p
//                 className="text-lg font-semibold"
//                 style={{ color: colors.text }}
//               >
//                 5.37 hrs/day
//               </p>
//             </div>
//             <div
//               className="p-3 rounded-md text-center"
//               style={{ backgroundColor: "#fffbeb" }}
//             >
//               <p
//                 className="text-sm font-medium"
//                 style={{ color: colors.warning }}
//               >
//                 Only 4% Mumbai
//               </p>
//               <p
//                 className="text-lg font-semibold"
//                 style={{ color: colors.text }}
//               >
//                 24/7 Supply
//               </p>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//       <div className="col-span-4 space-y-4">
//         <StatCard
//           icon={Droplets}
//           title="Cities Facing Water Stress"
//           value="40%"
//           subtitle="By 2030 (NITI Aayog)"
//           color={colors.danger}
//           source="NITI Aayog"
//         />
//         <StatCard
//           icon={Clock}
//           title="Mumbai Average Supply"
//           value="5.37 hrs"
//           subtitle="Per day in 2024"
//           color={colors.warning}
//           source="Praja Foundation"
//         />
//         <StatCard
//           icon={Users}
//           title="Slum Water Supply"
//           value="45 LPCD"
//           subtitle="vs 135 LPCD non-slums"
//           color={colors.teal}
//           source="Mumbai Study"
//         />
//         <StatCard
//           icon={TrendingUp}
//           title="Water Complaints Rise"
//           value="88%"
//           subtitle="Increase in past decade"
//           trend={88}
//           color={colors.purple}
//           source="RTI Data"
//         />
//       </div>
//     </div>,

//     // View 4: Air Pollution Health Crisis
//     <div key="pollution" className="grid grid-cols-12 gap-6 h-full">
//       <div className="col-span-8">
//         <motion.div
//           key={`pollution-${animationKey}`}
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           className="bg-white rounded-lg p-8 h-full border"
//           style={{
//             backgroundColor: colors.cardBg,
//             borderColor: colors.border,
//             boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
//           }}
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2
//               className="text-2xl font-semibold"
//               style={{ color: colors.text }}
//             >
//               Air Pollution: Health Impact & PM2.5 Levels
//             </h2>
//             <div className="text-sm" style={{ color: colors.textSecondary }}>
//               Source: WHO & Regional Health Data
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={400}>
//             <ComposedChart data={airPollutionData}>
//               <CartesianGrid strokeDasharray="3 3" stroke={colors.border} />
//               <XAxis
//                 dataKey="city"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <YAxis
//                 yAxisId="left"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <YAxis
//                 yAxisId="right"
//                 orientation="right"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: colors.cardBg,
//                   borderColor: colors.border,
//                   borderRadius: "8px",
//                   color: colors.text,
//                   boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
//                 }}
//               />
//               <Legend />
//               <Bar
//                 yAxisId="left"
//                 dataKey="pm25"
//                 fill={colors.warning}
//                 name="PM 2.5 Level"
//                 radius={[4, 4, 0, 0]}
//               />
//               <Line
//                 yAxisId="right"
//                 type="monotone"
//                 dataKey="lifeExpectancyLoss"
//                 stroke={colors.danger}
//                 strokeWidth={3}
//                 name="Life Expectancy Loss (Years)"
//                 dot={{ fill: colors.danger, r: 4 }}
//               />
//             </ComposedChart>
//           </ResponsiveContainer>
//         </motion.div>
//       </div>
//       <div className="col-span-4 space-y-4">
//         <StatCard
//           icon={Wind}
//           title="Highest PM2.5"
//           value="95"
//           subtitle="Patna"
//           color={colors.warning}
//           source="Air Quality Index"
//         />
//         <StatCard
//           icon={Heart}
//           title="Max Life Expectancy Loss"
//           value="8.9 Yrs"
//           subtitle="Patna"
//           color={colors.danger}
//           source="Health Reports"
//         />
//         <StatCard
//           icon={Target}
//           title="Respiratory Cases"
//           value="230K+"
//           subtitle="Across 5 cities"
//           color={colors.purple}
//           source="Hospital Data"
//         />
//         <StatCard
//           icon={Skull}
//           title="Pollution-Related Deaths"
//           value="9-16%"
//           subtitle="Of total mortality"
//           color={colors.secondary}
//           source="WHO"
//         />
//       </div>
//     </div>,

//     // View 5: Civic Complaints Reality
//     <div key="complaints" className="grid grid-cols-12 gap-6 h-full">
//       <div className="col-span-8">
//         <motion.div
//           key={`complaints-${animationKey}`}
//           initial={{ y: 20, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           className="bg-white rounded-lg p-8 h-full border"
//           style={{
//             backgroundColor: colors.cardBg,
//             borderColor: colors.border,
//             boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
//           }}
//         >
//           <div className="flex justify-between items-center mb-6">
//             <h2
//               className="text-2xl font-semibold"
//               style={{ color: colors.text }}
//             >
//               Civic Complaints: Filed vs Resolved
//             </h2>
//             <div className="text-sm" style={{ color: colors.textSecondary }}>
//               Source: BBMP Bengaluru (5.5 Months Data)
//             </div>
//           </div>
//           <ResponsiveContainer width="100%" height={400}>
//             <BarChart
//               data={complaintCategories}
//               layout="vertical"
//               margin={{ left: 50, right: 20 }}
//             >
//               <CartesianGrid strokeDasharray="3 3" stroke={colors.border} />
//               <XAxis
//                 type="number"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//               />
//               <YAxis
//                 type="category"
//                 dataKey="category"
//                 tick={{ fill: colors.textSecondary }}
//                 axisLine={{ stroke: colors.border }}
//                 width={140}
//               />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: colors.cardBg,
//                   borderColor: colors.border,
//                   borderRadius: "8px",
//                   color: colors.text,
//                   boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
//                 }}
//               />
//               <Legend />
//               <Bar
//                 dataKey="complaints"
//                 fill={colors.danger}
//                 name="Total Complaints"
//                 radius={[0, 4, 4, 0]}
//               />
//               <Bar
//                 dataKey="resolved"
//                 fill={colors.success}
//                 name="Resolved"
//                 radius={[0, 4, 4, 0]}
//               />
//             </BarChart>
//           </ResponsiveContainer>
//         </motion.div>
//       </div>
//       <div className="col-span-4 space-y-4">
//         <StatCard
//           icon={FileText}
//           title="Total Complaints"
//           value="126,974"
//           subtitle="In just 5.5 months"
//           color={colors.warning}
//           source="BBMP Portal"
//         />
//         <StatCard
//           icon={CheckCircle}
//           title="Overall Resolution Rate"
//           value="72%"
//           subtitle="Across all categories"
//           color={colors.success}
//           source="BBMP Portal"
//         />
//         <StatCard
//           icon={AlertTriangle}
//           title="Highest Grievance"
//           value="Roads"
//           subtitle="38,092 complaints (30%)"
//           color={colors.danger}
//           source="Citizen Reports"
//         />
//         <StatCard
//           icon={Clock}
//           title="Pending Issues"
//           value="35K+"
//           subtitle="Awaiting municipal action"
//           color={colors.blue}
//           source="BBMP Portal"
//         />
//       </div>
//     </div>,
//   ];

//   return (
//     <div
//       className="flex h-screen overflow-hidden"
//       style={{
//         backgroundColor: colors.background,
//         color: colors.text,
//         fontFamily: "system-ui, -apple-system, sans-serif",
//       }}
//     >
//       {/* Sidebar Navigation */}
//       <div
//         className="w-64 bg-white border-r flex flex-col z-10"
//         style={{ borderColor: colors.border }}
//       >
//         <div className="p-6 border-b" style={{ borderColor: colors.border }}>
//           <div className="flex items-center gap-2 mb-1">
//             <Building className="w-6 h-6" style={{ color: colors.blue }} />
//             <h1 className="text-xl font-bold">CivicPulse</h1>
//           </div>
//           <p className="text-xs" style={{ color: colors.textSecondary }}>
//             Urban Infrastructure Dashboard
//           </p>
//         </div>

//         <div className="flex-1 p-4 space-y-2 overflow-y-auto">
//           {[
//             { name: "Pothole Crisis", icon: AlertTriangle },
//             { name: "Traffic Impact", icon: Car },
//             { name: "Water Supply", icon: Droplets },
//             { name: "Air Quality", icon: Wind },
//             { name: "Civic Complaints", icon: FileText },
//           ].map((item, idx) => (
//             <button
//               key={item.name}
//               onClick={() => {
//                 setCurrentView(idx);
//                 setAnimationKey((prev) => prev + 1); // Trigger re-animation on manual click
//               }}
//               className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors"
//               style={{
//                 backgroundColor:
//                   currentView === idx ? `${colors.blue}15` : "transparent",
//                 color: currentView === idx ? colors.blue : colors.textSecondary,
//               }}
//             >
//               <item.icon className="w-5 h-5" />
//               {item.name}
//             </button>
//           ))}
//         </div>

//         <div className="p-4 border-t" style={{ borderColor: colors.border }}>
//           <div
//             className="flex items-center gap-2 text-xs font-medium"
//             style={{ color: colors.success }}
//           >
//             <Activity className="w-4 h-4" /> Live Data Sync Active
//           </div>
//         </div>
//       </div>

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col overflow-hidden relative">
//         <header
//           className="bg-white border-b px-8 py-5 flex justify-between items-center z-10"
//           style={{ borderColor: colors.border }}
//         >
//           <div>
//             <h2
//               className="text-xl font-semibold"
//               style={{ color: colors.text }}
//             >
//               {
//                 [
//                   "National Pothole Fatalities",
//                   "Traffic Congestion Economics",
//                   "Urban Water Availability",
//                   "Air Quality Health Impact",
//                   "Municipal Grievance Tracker",
//                 ][currentView]
//               }
//             </h2>
//             <p className="text-sm mt-1" style={{ color: colors.textSecondary }}>
//               Real-time analytics and historical data visualization
//             </p>
//           </div>
//           <div className="flex gap-3">
//             <button
//               className="flex items-center gap-2 px-4 py-2 bg-white border rounded-md text-sm font-medium transition-colors hover:bg-gray-50"
//               style={{ borderColor: colors.border, color: colors.text }}
//             >
//               <FileText className="w-4 h-4" />
//               Export Report
//             </button>
//           </div>
//         </header>

//         <main className="flex-1 p-8 overflow-y-auto bg-gray-50/50">
//           <AnimatePresence mode="wait">{views[currentView]}</AnimatePresence>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default App;

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  ComposedChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  AlertTriangle,
  Users,
  Clock,
  TrendingUp,
  MapPin,
  CheckCircle,
  ArrowUp,
  ArrowDown,
  Skull,
  Droplets,
  Heart,
  Wind,
  Activity,
  FileText,
  Target,
} from "lucide-react";

const App = () => {
  const [currentView, setCurrentView] = useState(0);
  const [animationKey, setAnimationKey] = useState(0);

  // REAL DATA FROM RESEARCH
  const potholeData = [
    { year: "2020", deaths: 1726, accidents: 4203, injuries: 3654 },
    { year: "2021", deaths: 1696, accidents: 4156, injuries: 3598 },
    { year: "2022", deaths: 1934, accidents: 4712, injuries: 4089 },
    { year: "2023", deaths: 2213, accidents: 5389, injuries: 4672 },
    { year: "2024", deaths: 1869, accidents: 4596, injuries: 3943 },
  ];

  const trafficData = [
    {
      city: "Kolkata",
      timePerKm: 3.46,
      hoursLost: 134,
      globalRank: 1,
      economicLoss: 28500,
    },
    {
      city: "Bengaluru",
      timePerKm: 3.37,
      hoursLost: 117,
      globalRank: 2,
      economicLoss: 31200,
    },
    {
      city: "Pune",
      timePerKm: 3.34,
      hoursLost: 108,
      globalRank: 4,
      economicLoss: 24800,
    },
    {
      city: "Mumbai",
      timePerKm: 3.31,
      hoursLost: 101,
      globalRank: 5,
      economicLoss: 35600,
    },
    {
      city: "Delhi",
      timePerKm: 3.18,
      hoursLost: 95,
      globalRank: 8,
      economicLoss: 25900,
    },
    {
      city: "Hyderabad",
      timePerKm: 3.15,
      hoursLost: 89,
      globalRank: 12,
      economicLoss: 22400,
    },
    {
      city: "Chennai",
      timePerKm: 3.12,
      hoursLost: 87,
      globalRank: 15,
      economicLoss: 21800,
    },
    {
      city: "Jaipur",
      timePerKm: 2.98,
      hoursLost: 78,
      globalRank: 22,
      economicLoss: 18500,
    },
  ];

  const waterCrisisData = [
    {
      city: "Chennai",
      accessIssue: 17,
      tankerDependency: 14,
      hoursPerDay: 2.1,
    },
    {
      city: "Mumbai",
      accessIssue: 12,
      tankerDependency: 11,
      hoursPerDay: 5.37,
    },
    { city: "Delhi", accessIssue: 9, tankerDependency: 8, hoursPerDay: 8.2 },
    {
      city: "Bengaluru",
      accessIssue: 11,
      tankerDependency: 9,
      hoursPerDay: 4.8,
    },
    {
      city: "Hyderabad",
      accessIssue: 8,
      tankerDependency: 7,
      hoursPerDay: 6.1,
    },
  ];

  const airPollutionData = [
    { city: "Delhi", pm25: 89, lifeExpectancyLoss: 8.2, deathsPercent: 15 },
    { city: "Kolkata", pm25: 76, lifeExpectancyLoss: 6.8, deathsPercent: 12 },
    { city: "Mumbai", pm25: 58, lifeExpectancyLoss: 4.9, deathsPercent: 9 },
    { city: "Ahmedabad", pm25: 72, lifeExpectancyLoss: 6.2, deathsPercent: 11 },
    { city: "Patna", pm25: 95, lifeExpectancyLoss: 8.9, deathsPercent: 16 },
  ];

  const complaintCategories = [
    { category: "Roads & Infra", complaints: 38092, resolved: 22455 },
    { category: "Water Supply", complaints: 25395, resolved: 19546 },
    { category: "Garbage", complaints: 22743, resolved: 18194 },
    { category: "Street Lights", complaints: 15246, resolved: 13721 },
    { category: "Drainage", complaints: 12697, resolved: 8888 },
  ];

  // Deep, minimalist dark palette referenced from the JanSamwaad image background
  const colors = {
    danger: "#ef4444", // Clean red
    warning: "#f59e0b", // Amber
    success: "#10b981", // Emerald
    accent: "#94a3b8", // Slate (replacing blue/purple for neutrality)
    background: "#09090b", // Very deep charcoal (almost black)
    cardBg: "#121214", // Slightly lighter for cards
    border: "#27272a", // Subtle border
    text: "#fafafa", // Pure white
    textSecondary: "#a1a1aa", // Muted gray
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentView((prev) => (prev + 1) % 5);
      setAnimationKey((prev) => prev + 1);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  const StatCard = ({
    icon: Icon,
    title,
    value,
    subtitle,
    trend,
    color = colors.accent,
    source,
  }) => (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex-1 rounded-xl p-6 border flex flex-col justify-between"
      style={{
        backgroundColor: colors.cardBg,
        borderColor: colors.border,
      }}
    >
      <div>
        <div className="flex items-start justify-between mb-4">
          <div
            className="p-2 rounded-lg"
            style={{ backgroundColor: `${color}15` }}
          >
            <Icon className="w-5 h-5" style={{ color }} />
          </div>
          {trend && (
            <div
              className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold tracking-wide"
              style={{
                color: trend > 0 ? colors.danger : colors.success,
                backgroundColor:
                  trend > 0 ? `${colors.danger}15` : `${colors.success}15`,
              }}
            >
              {trend > 0 ? (
                <ArrowUp className="w-3 h-3" />
              ) : (
                <ArrowDown className="w-3 h-3" />
              )}
              {Math.abs(trend)}%
            </div>
          )}
        </div>
        <h3
          className="text-3xl font-bold tracking-tight mb-1"
          style={{ color: colors.text }}
        >
          {value}
        </h3>
        <p
          className="text-sm font-medium"
          style={{ color: colors.textSecondary }}
        >
          {title}
        </p>
      </div>
      <div className="mt-6 flex justify-between items-end">
        <p className="text-xs" style={{ color: colors.textSecondary }}>
          {subtitle}
        </p>
        {source && (
          <span
            className="text-[10px] uppercase tracking-wider font-semibold opacity-50"
            style={{ color: colors.textSecondary }}
          >
            {source}
          </span>
        )}
      </div>
    </motion.div>
  );

  // Reusable component for the central chart card
  const ChartCard = ({ title, source, children }) => (
    <motion.div
      key={`chart-${animationKey}`}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex-1 rounded-2xl p-8 border flex flex-col relative overflow-hidden"
      style={{ backgroundColor: colors.cardBg, borderColor: colors.border }}
    >
      <div className="flex justify-between items-center mb-8">
        <h2
          className="text-2xl font-bold tracking-tight"
          style={{ color: colors.text }}
        >
          {title}
        </h2>
        <div
          className="text-xs font-medium tracking-wider uppercase px-3 py-1.5 rounded-full"
          style={{ backgroundColor: "#ffffff08", color: colors.textSecondary }}
        >
          {source}
        </div>
      </div>
      <div className="flex-1 min-h-0 w-full">{children}</div>
    </motion.div>
  );

  // Common Tooltip Styling
  const customTooltipStyle = {
    backgroundColor: colors.background,
    border: `1px solid ${colors.border}`,
    borderRadius: "12px",
    color: colors.text,
    padding: "12px 16px",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.5)",
  };

  const views = [
    // View 1: Pothole Crisis
    <div key="potholes" className="h-full w-full flex flex-col gap-6">
      <ChartCard
        title="National Pothole Fatalities & Accidents (2020-2024)"
        source="MoRTH Data"
      >
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={potholeData}
            margin={{ top: 20, right: 20, bottom: 0, left: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={colors.border}
              vertical={false}
            />
            <XAxis
              dataKey="year"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={{ stroke: colors.border }}
              tickLine={false}
              dy={10}
            />
            <YAxis
              yAxisId="left"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dx={-10}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dx={10}
            />
            <Tooltip
              contentStyle={customTooltipStyle}
              itemStyle={{ color: colors.textSecondary }}
            />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Bar
              yAxisId="left"
              dataKey="accidents"
              fill={colors.accent}
              name="Accidents"
              radius={[4, 4, 0, 0]}
              barSize={40}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="deaths"
              stroke={colors.danger}
              strokeWidth={4}
              name="Deaths"
              dot={{
                fill: colors.cardBg,
                stroke: colors.danger,
                strokeWidth: 3,
                r: 6,
              }}
              activeDot={{ r: 8 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="flex gap-6 h-48 shrink-0">
        <StatCard
          icon={Skull}
          title="Total Deaths"
          value="9,438"
          subtitle="Recorded 2020-2024"
          trend={53}
          color={colors.danger}
          source="Outlook"
        />
        <StatCard
          icon={AlertTriangle}
          title="Total Accidents"
          value="23,056"
          subtitle="Across all state highways"
          color={colors.warning}
          source="Parliament"
        />
        <StatCard
          icon={Activity}
          title="Grievous Injuries"
          value="9,670"
          subtitle="Severe lifelong impacts"
          color={colors.accent}
          source="Police Reports"
        />
        <StatCard
          icon={MapPin}
          title="Worst Affected"
          value="Uttar Pradesh"
          subtitle="54% of national fatalities"
          color={colors.danger}
          source="MoRTH"
        />
      </div>
    </div>,

    // View 2: Traffic Impact
    <div key="traffic" className="h-full w-full flex flex-col gap-6">
      <ChartCard
        title="Traffic Congestion: Hours Lost vs Economic Damage"
        source="TomTom Index 2024"
      >
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={trafficData}
            margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={colors.border}
              vertical={false}
            />
            <XAxis
              dataKey="city"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={{ stroke: colors.border }}
              tickLine={false}
              dy={10}
            />
            <YAxis
              yAxisId="left"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dx={-10}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dx={10}
            />
            <Tooltip
              contentStyle={customTooltipStyle}
              itemStyle={{ color: colors.textSecondary }}
            />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Bar
              yAxisId="left"
              dataKey="hoursLost"
              fill={colors.warning}
              name="Hours Lost/Year"
              radius={[4, 4, 0, 0]}
              barSize={40}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="economicLoss"
              stroke={colors.danger}
              strokeWidth={4}
              name="Economic Loss (₹)"
              dot={{
                fill: colors.cardBg,
                stroke: colors.danger,
                strokeWidth: 3,
                r: 6,
              }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="flex gap-6 h-48 shrink-0">
        <StatCard
          icon={Target}
          title="Worst Economic Hit"
          value="Mumbai"
          subtitle="₹35.6K loss per person"
          color={colors.danger}
          source="Analysis"
        />
        <StatCard
          icon={Clock}
          title="Most Time Lost"
          value="Kolkata"
          subtitle="134 hours wasted yearly"
          color={colors.warning}
          source="TomTom"
        />
        <StatCard
          icon={TrendingUp}
          title="National Loss"
          value="₹1.47L Cr"
          subtitle="Annual economic impact"
          color={colors.accent}
          source="Estimate"
        />
        <StatCard
          icon={Users}
          title="Average Impact"
          value="130 hrs"
          subtitle="Lost per commuter annually"
          color={colors.success}
          source="Survey"
        />
      </div>
    </div>,

    // View 3: Water Crisis
    <div key="water" className="h-full w-full flex flex-col gap-6">
      <ChartCard
        title="Urban Water Crisis: Access Constraints & Supply Hours"
        source="Brown Univ CIUG"
      >
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={waterCrisisData}
            margin={{ top: 20, right: 20, bottom: 0, left: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={colors.border}
              vertical={false}
            />
            <XAxis
              dataKey="city"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={{ stroke: colors.border }}
              tickLine={false}
              dy={10}
            />
            <YAxis
              yAxisId="left"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dx={-10}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dx={10}
            />
            <Tooltip
              contentStyle={customTooltipStyle}
              itemStyle={{ color: colors.textSecondary }}
            />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Bar
              yAxisId="left"
              dataKey="accessIssue"
              fill={colors.danger}
              name="Access Issues (%)"
              radius={[4, 4, 0, 0]}
              barSize={30}
            />
            <Bar
              yAxisId="left"
              dataKey="tankerDependency"
              fill={colors.warning}
              name="Tanker Reliance (%)"
              radius={[4, 4, 0, 0]}
              barSize={30}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="hoursPerDay"
              stroke={colors.success}
              strokeWidth={4}
              name="Supply (Hrs/Day)"
              dot={{
                fill: colors.cardBg,
                stroke: colors.success,
                strokeWidth: 3,
                r: 6,
              }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="flex gap-6 h-48 shrink-0">
        <StatCard
          icon={Droplets}
          title="Water Stress Risk"
          value="40%"
          subtitle="Indian cities by 2030"
          color={colors.danger}
          source="NITI Aayog"
        />
        <StatCard
          icon={Clock}
          title="Mumbai Avg Supply"
          value="5.37 hrs"
          subtitle="Daily availability in 2024"
          color={colors.warning}
          source="Praja"
        />
        <StatCard
          icon={Users}
          title="Slum Allocation"
          value="45 LPCD"
          subtitle="Compared to 135 non-slum"
          color={colors.accent}
          source="Study"
        />
        <StatCard
          icon={Activity}
          title="Complaints Spike"
          value="+88%"
          subtitle="Increase over past decade"
          trend={88}
          color={colors.danger}
          source="RTI"
        />
      </div>
    </div>,

    // View 4: Air Pollution
    <div key="pollution" className="h-full w-full flex flex-col gap-6">
      <ChartCard
        title="Air Quality: PM2.5 Levels & Life Expectancy Impact"
        source="WHO Health Data"
      >
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={airPollutionData}
            margin={{ top: 20, right: 20, bottom: 0, left: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={colors.border}
              vertical={false}
            />
            <XAxis
              dataKey="city"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={{ stroke: colors.border }}
              tickLine={false}
              dy={10}
            />
            <YAxis
              yAxisId="left"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dx={-10}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dx={10}
            />
            <Tooltip
              contentStyle={customTooltipStyle}
              itemStyle={{ color: colors.textSecondary }}
            />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="pm25"
              fill={`${colors.warning}20`}
              stroke={colors.warning}
              strokeWidth={3}
              name="PM 2.5 Concentration"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="lifeExpectancyLoss"
              stroke={colors.danger}
              strokeWidth={4}
              name="Life Lost (Years)"
              dot={{
                fill: colors.cardBg,
                stroke: colors.danger,
                strokeWidth: 3,
                r: 6,
              }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="flex gap-6 h-48 shrink-0">
        <StatCard
          icon={Wind}
          title="Peak PM2.5"
          value="95"
          subtitle="Recorded in Patna"
          color={colors.warning}
          source="AQI Index"
        />
        <StatCard
          icon={Heart}
          title="Life Expectancy Hit"
          value="8.9 Yrs"
          subtitle="Maximum regional impact"
          color={colors.danger}
          source="Health Data"
        />
        <StatCard
          icon={Activity}
          title="Respiratory Issues"
          value="230K+"
          subtitle="Cases across top 5 cities"
          color={colors.accent}
          source="Hospitals"
        />
        <StatCard
          icon={Skull}
          title="Mortality Rate"
          value="16%"
          subtitle="Attributed to pollution"
          color={colors.danger}
          source="WHO"
        />
      </div>
    </div>,

    // View 5: Civic Complaints
    <div key="complaints" className="h-full w-full flex flex-col gap-6">
      <ChartCard
        title="Municipal Grievance Resolution Matrix"
        source="BBMP Portal (5.5 Months)"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={complaintCategories}
            layout="vertical"
            margin={{ top: 0, right: 30, bottom: 0, left: 20 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={colors.border}
              horizontal={false}
            />
            <XAxis
              type="number"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis
              type="category"
              dataKey="category"
              tick={{ fill: colors.textSecondary, fontSize: 12 }}
              axisLine={{ stroke: colors.border }}
              tickLine={false}
              width={100}
            />
            <Tooltip
              contentStyle={customTooltipStyle}
              itemStyle={{ color: colors.textSecondary }}
              cursor={{ fill: `${colors.border}40` }}
            />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Bar
              dataKey="complaints"
              fill={colors.accent}
              name="Total Filed"
              radius={[0, 4, 4, 0]}
              barSize={24}
            />
            <Bar
              dataKey="resolved"
              fill={colors.success}
              name="Successfully Resolved"
              radius={[0, 4, 4, 0]}
              barSize={24}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="flex gap-6 h-48 shrink-0">
        <StatCard
          icon={FileText}
          title="Total Complaints"
          value="126,974"
          subtitle="Filed in half a year"
          color={colors.warning}
          source="BBMP"
        />
        <StatCard
          icon={CheckCircle}
          title="Resolution Rate"
          value="72%"
          subtitle="Municipal efficiency score"
          color={colors.success}
          source="Portal"
        />
        <StatCard
          icon={AlertTriangle}
          title="Highest Grievance"
          value="Roads"
          subtitle="30% of all reported issues"
          color={colors.danger}
          source="Citizens"
        />
        <StatCard
          icon={Clock}
          title="Backlog Queue"
          value="35K+"
          subtitle="Issues pending action"
          color={colors.accent}
          source="Status"
        />
      </div>
    </div>,
  ];

  return (
    <div
      className="flex flex-col h-screen w-full overflow-hidden"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      <main className="flex-1 p-8 w-full max-w-7xl mx-auto h-full flex flex-col">
        <AnimatePresence mode="wait">{views[currentView]}</AnimatePresence>
      </main>

      {/* Minimalistic slide indicator */}
      <div className="absolute top-8 right-12 flex gap-2 z-50">
        {[0, 1, 2, 3, 4].map((idx) => (
          <div
            key={idx}
            className="w-1.5 h-1.5 rounded-full transition-all duration-500"
            style={{
              backgroundColor:
                currentView === idx ? colors.text : colors.border,
              transform: currentView === idx ? "scale(1.5)" : "scale(1)",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
