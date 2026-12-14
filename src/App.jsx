import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  Activity, AlertTriangle, ArrowDown, ArrowDownRight, ArrowUpRight, BarChart3, Bell,
  Calendar, Camera, Car, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleDollarSign, CircleUser,
  Clock, Cloud, Database, Eye, EyeOff, Filter, Gauge, Image as ImageIcon, Info, LayoutDashboard, Lock,
  LogIn, LogOut, Mail, Menu, Moon, MoreVertical, Pause, Play, Search, Server, Settings, ShieldAlert,
  ShieldCheck, Smartphone, Sparkles, Sun, UserCheck, Users, Wifi, X, Zap
} from 'lucide-react';

import awsIotCoreSvg from './assets/aws/aws-iot-core.svg';
import awsLambdaSvg from './assets/aws/aws-lambda.svg';
import awsDynamoDbSvg from './assets/aws/aws-dynamodb.svg';
import awsS3Svg from './assets/aws/aws-s3.svg';
import awsApiGatewaySvg from './assets/aws/aws-api-gateway.svg';
import awsCognitoSvg from './assets/aws/aws-cognito.svg';
import awsCloudFrontSvg from './assets/aws/aws-cloudfront.svg';
import awsCloudWatchSvg from './assets/aws/aws-cloudwatch.svg';
import awsBrandSvg from './assets/aws/aws-brand.svg';
import raspberryPiSvg from './assets/aws/raspberry-pi.svg';
import AsciiField from './ascii/AsciiField';
import {
  citationScene, detectedCarScene, edgeTowerScene, roadCameraScene, speedZoneScene, topDownCarScene
} from './ascii/scenes';
import { gateNightScene } from './ascii/gateNight';

import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart,
  Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts';

// ASCII scenes are created once and shared; see src/ascii.
const heroGate = gateNightScene({
  // LED board: value, caption, and true when it is a warning
  messages: [
    ['35', 'km/h limit'],
    ['1,284', 'vehicles'],
    ['93.3%', 'compliant'],
    ['86', 'violations', true],
  ],
  // Cars in the picture. Odd entries drive in, so only the others are measured.
  passes: [
    { speed: 31 },
    { speed: 29 },
    { speed: 52, plate: 'MDE 4582' },
    { speed: 33 },
  ],
});
const heroRadar = topDownCarScene();
const heroSpeedZone = speedZoneScene();
const heroCloud = edgeTowerScene();
const liveRoad = roadCameraScene({ plate: 'MDE 4582' });
const peakIncident = citationScene({ tag: 'Vehicle · 97%', plate: 'WXY 8812', zoom: 0.96, cy: 0.5 });
const loginCar = detectedCarScene({ cx: 0.5, cy: 0.49, zoom: 1.08 });

const NAV_GROUPS = [
  {
    title: 'Platform',
    items: [
      ['Overview', LayoutDashboard],
      ['Live Monitoring', Camera],
      ['Violations', AlertTriangle],
      ['Vehicle Records', Car],
      ['Analytics', BarChart3],
    ]
  },
  {
    title: 'System',
    items: [
      ['Cost Summary', CircleDollarSign],
      ['System Health', Activity],
      ['Settings', Settings],
    ]
  }
];

const trafficTrend = [
  { time: '07:00', vehicles: 54, violations: 2 },
  { time: '08:00', vehicles: 122, violations: 8 },
  { time: '09:00', vehicles: 148, violations: 11 },
  { time: '10:00', vehicles: 112, violations: 7 },
  { time: '11:00', vehicles: 97, violations: 5 },
  { time: '12:00', vehicles: 136, violations: 10 },
  { time: '13:00', vehicles: 127, violations: 9 },
  { time: '14:00', vehicles: 119, violations: 7 },
  { time: '15:00', vehicles: 151, violations: 12 },
  { time: '16:00', vehicles: 174, violations: 15 },
  { time: '17:00', vehicles: 144, violations: 10 },
];

const categories = [
  { name: 'Staff', value: 28 },
  { name: 'On-Campus Student', value: 36 },
  { name: 'Off-Campus Student', value: 25 },
  { name: 'Visitor', value: 11 },
];

const categoryOptions = [
  { value: 'All', label: 'All Categories' },
  { value: 'Staff', label: 'Staff' },
  { value: 'On-Campus Student', label: 'On-Campus Student' },
  { value: 'Off-Campus Student', label: 'Off-Campus Student' },
  { value: 'Visitor', label: 'Visitor' },
];

// 14 realistic violation records (capped to 10 per table view with pagination)
const violationsData = [
  { id: 'VIO-20260812-0042', time: '12 Aug 2026 · 10:42 AM', user: 'Ahmad Farhan', userId: 'B032110023', plate: 'MDE 4582', category: 'On-Campus Student', speed: 52, limit: 35, location: 'Main Campus Road', status: 'High' },
  { id: 'VIO-20260812-0041', time: '12 Aug 2026 · 10:35 AM', user: 'Kenneth Tan', userId: 'VIS-8802', plate: 'JSV 8821', category: 'Visitor', speed: 67, limit: 35, location: 'Main Campus Road', status: 'Critical' },
  { id: 'VIO-20260812-0040', time: '12 Aug 2026 · 10:22 AM', user: 'Dr. Siti Aminah', userId: 'STF-1049', plate: 'MCT 3108', category: 'Staff', speed: 43, limit: 35, location: 'Faculty Zone', status: 'Moderate' },
  { id: 'VIO-20260812-0039', time: '12 Aug 2026 · 10:08 AM', user: 'Muhammad Daniel', userId: 'B022010045', plate: 'MBX 7714', category: 'Off-Campus Student', speed: 48, limit: 35, location: 'Main Campus Road', status: 'High' },
  { id: 'VIO-20260812-0038', time: '12 Aug 2026 · 09:51 AM', user: 'Nurul Izzah', userId: 'B032210012', plate: 'VBP 1932', category: 'On-Campus Student', speed: 41, limit: 35, location: 'Residential College', status: 'Moderate' },
  { id: 'VIO-20260812-0037', time: '12 Aug 2026 · 09:30 AM', user: 'Marcus Wong', userId: 'VIS-8819', plate: 'WXY 4021', category: 'Visitor', speed: 55, limit: 35, location: 'Main Gate Boulevard', status: 'High' },
  { id: 'VIO-20260812-0036', time: '12 Aug 2026 · 09:12 AM', user: 'Prof. Ir. Radzi', userId: 'STF-0821', plate: 'JQK 6632', category: 'Staff', speed: 44, limit: 35, location: 'Administration Ring', status: 'Moderate' },
  { id: 'VIO-20260812-0035', time: '12 Aug 2026 · 08:45 AM', user: 'Wong Jun Wei', userId: 'B012110098', plate: 'PKH 2291', category: 'Off-Campus Student', speed: 49, limit: 35, location: 'Faculty Zone', status: 'High' },
  { id: 'VIO-20260812-0034', time: '12 Aug 2026 · 08:20 AM', user: 'Syahirah Zainal', userId: 'B032110115', plate: 'AKR 5110', category: 'On-Campus Student', speed: 40, limit: 35, location: 'Residential College', status: 'Moderate' },
  { id: 'VIO-20260812-0033', time: '12 Aug 2026 · 07:55 AM', user: 'Tenaga Vendor', userId: 'VIS-7741', plate: 'BLW 8933', category: 'Visitor', speed: 58, limit: 35, location: 'Main Gate Boulevard', status: 'High' },
  { id: 'VIO-20260812-0032', time: '12 Aug 2026 · 07:40 AM', user: 'En. Hashim', userId: 'STF-1190', plate: 'VDE 1109', category: 'Staff', speed: 42, limit: 35, location: 'Main Campus Road', status: 'Moderate' },
  { id: 'VIO-20260812-0031', time: '12 Aug 2026 · 07:15 AM', user: 'Amirul Hakim', userId: 'B022210034', plate: 'NBQ 9081', category: 'Off-Campus Student', speed: 46, limit: 35, location: 'Faculty Zone', status: 'Moderate' },
  { id: 'VIO-20260811-0030', time: '11 Aug 2026 · 16:30 PM', user: 'Ahmad Farhan', userId: 'B032110023', plate: 'MDE 4582', category: 'On-Campus Student', speed: 50, limit: 35, location: 'Main Campus Road', status: 'High' },
  { id: 'VIO-20260811-0029', time: '11 Aug 2026 · 15:10 PM', user: 'Kenneth Tan', userId: 'VIS-8802', plate: 'JSV 8821', category: 'Visitor', speed: 63, limit: 35, location: 'Main Campus Road', status: 'Critical' },
];

// Vehicle records linked to registered campus users (checks ALL cars: both over speed and within limit)
const userVehicleRecords = [
  {
    id: 'USR-01',
    user: 'Ahmad Farhan',
    userId: 'B032110023',
    plate: 'MDE 4582',
    category: 'On-Campus Student',
    detections: 14,
    violations: 3,
    status: 'Over Speed',
    highestSpeed: 52,
    latestTime: '12 Aug 2026 · 10:42 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 6, violations: 1, maxSpeed: 52, status: 'Over Speed' },
      { date: '11 Aug 2026', detections: 4, violations: 2, maxSpeed: 50, status: 'Over Speed' },
      { date: '10 Aug 2026', detections: 4, violations: 0, maxSpeed: 33, status: 'Within Limit' },
    ]
  },
  {
    id: 'USR-02',
    user: 'Kenneth Tan',
    userId: 'VIS-8802',
    plate: 'JSV 8821',
    category: 'Visitor',
    detections: 4,
    violations: 2,
    status: 'Over Speed',
    highestSpeed: 67,
    latestTime: '12 Aug 2026 · 10:35 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 2, violations: 1, maxSpeed: 67, status: 'Over Speed' },
      { date: '11 Aug 2026', detections: 2, violations: 1, maxSpeed: 63, status: 'Over Speed' },
    ]
  },
  {
    id: 'USR-03',
    user: 'Dr. Siti Aminah',
    userId: 'STF-1049',
    plate: 'MCT 3108',
    category: 'Staff',
    detections: 18,
    violations: 1,
    status: 'Over Speed',
    highestSpeed: 43,
    latestTime: '12 Aug 2026 · 10:22 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 6, violations: 1, maxSpeed: 43, status: 'Over Speed' },
      { date: '11 Aug 2026', detections: 6, violations: 0, maxSpeed: 32, status: 'Within Limit' },
      { date: '10 Aug 2026', detections: 6, violations: 0, maxSpeed: 34, status: 'Within Limit' },
    ]
  },
  {
    id: 'USR-04',
    user: 'Muhammad Daniel',
    userId: 'B022010045',
    plate: 'MBX 7714',
    category: 'Off-Campus Student',
    detections: 9,
    violations: 2,
    status: 'Over Speed',
    highestSpeed: 48,
    latestTime: '12 Aug 2026 · 10:08 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 5, violations: 1, maxSpeed: 48, status: 'Over Speed' },
      { date: '11 Aug 2026', detections: 4, violations: 1, maxSpeed: 46, status: 'Over Speed' },
    ]
  },
  {
    id: 'USR-05',
    user: 'Nurul Izzah',
    userId: 'B032210012',
    plate: 'VBP 1932',
    category: 'On-Campus Student',
    detections: 11,
    violations: 1,
    status: 'Over Speed',
    highestSpeed: 41,
    latestTime: '12 Aug 2026 · 09:51 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 4, violations: 1, maxSpeed: 41, status: 'Over Speed' },
      { date: '11 Aug 2026', detections: 4, violations: 0, maxSpeed: 31, status: 'Within Limit' },
      { date: '10 Aug 2026', detections: 3, violations: 0, maxSpeed: 30, status: 'Within Limit' },
    ]
  },
  {
    id: 'USR-06',
    user: 'Dr. Chong Wei Ming',
    userId: 'STF-0912',
    plate: 'WKL 8829',
    category: 'Staff',
    detections: 24,
    violations: 0,
    status: 'Within Limit',
    highestSpeed: 32,
    latestTime: '12 Aug 2026 · 11:15 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 8, violations: 0, maxSpeed: 32, status: 'Within Limit' },
      { date: '11 Aug 2026', detections: 8, violations: 0, maxSpeed: 30, status: 'Within Limit' },
      { date: '10 Aug 2026', detections: 8, violations: 0, maxSpeed: 31, status: 'Within Limit' },
    ]
  },
  {
    id: 'USR-07',
    user: 'Fatin Nadhirah',
    userId: 'B032110087',
    plate: 'JRD 4019',
    category: 'On-Campus Student',
    detections: 16,
    violations: 0,
    status: 'Within Limit',
    highestSpeed: 33,
    latestTime: '12 Aug 2026 · 11:05 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 6, violations: 0, maxSpeed: 33, status: 'Within Limit' },
      { date: '11 Aug 2026', detections: 5, violations: 0, maxSpeed: 29, status: 'Within Limit' },
      { date: '10 Aug 2026', detections: 5, violations: 0, maxSpeed: 31, status: 'Within Limit' },
    ]
  },
  {
    id: 'USR-08',
    user: 'En. Khairul Anuar',
    userId: 'STF-0433',
    plate: 'PLM 6281',
    category: 'Staff',
    detections: 21,
    violations: 0,
    status: 'Within Limit',
    highestSpeed: 34,
    latestTime: '12 Aug 2026 · 10:50 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 7, violations: 0, maxSpeed: 34, status: 'Within Limit' },
      { date: '11 Aug 2026', detections: 7, violations: 0, maxSpeed: 32, status: 'Within Limit' },
      { date: '10 Aug 2026', detections: 7, violations: 0, maxSpeed: 33, status: 'Within Limit' },
    ]
  },
  {
    id: 'USR-09',
    user: 'Hafiz Syazwan',
    userId: 'B012210019',
    plate: 'BNG 3302',
    category: 'Off-Campus Student',
    detections: 12,
    violations: 0,
    status: 'Within Limit',
    highestSpeed: 31,
    latestTime: '12 Aug 2026 · 10:14 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 4, violations: 0, maxSpeed: 31, status: 'Within Limit' },
      { date: '11 Aug 2026', detections: 4, violations: 0, maxSpeed: 28, status: 'Within Limit' },
      { date: '10 Aug 2026', detections: 4, violations: 0, maxSpeed: 30, status: 'Within Limit' },
    ]
  },
  {
    id: 'USR-10',
    user: 'Sarah Lim',
    userId: 'VIS-8910',
    plate: 'KEU 9182',
    category: 'Visitor',
    detections: 3,
    violations: 0,
    status: 'Within Limit',
    highestSpeed: 29,
    latestTime: '12 Aug 2026 · 09:40 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 2, violations: 0, maxSpeed: 29, status: 'Within Limit' },
      { date: '11 Aug 2026', detections: 1, violations: 0, maxSpeed: 27, status: 'Within Limit' },
    ]
  },
  {
    id: 'USR-11',
    user: 'Mohd Zaki',
    userId: 'B032010072',
    plate: 'VDE 5521',
    category: 'On-Campus Student',
    detections: 15,
    violations: 0,
    status: 'Within Limit',
    highestSpeed: 34,
    latestTime: '12 Aug 2026 · 09:20 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 5, violations: 0, maxSpeed: 34, status: 'Within Limit' },
      { date: '11 Aug 2026', detections: 5, violations: 0, maxSpeed: 30, status: 'Within Limit' },
      { date: '10 Aug 2026', detections: 5, violations: 0, maxSpeed: 32, status: 'Within Limit' },
    ]
  },
  {
    id: 'USR-12',
    user: 'Pn. Rosnah',
    userId: 'STF-1205',
    plate: 'AKW 7099',
    category: 'Staff',
    detections: 19,
    violations: 0,
    status: 'Within Limit',
    highestSpeed: 30,
    latestTime: '12 Aug 2026 · 08:35 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 7, violations: 0, maxSpeed: 30, status: 'Within Limit' },
      { date: '11 Aug 2026', detections: 6, violations: 0, maxSpeed: 28, status: 'Within Limit' },
      { date: '10 Aug 2026', detections: 6, violations: 0, maxSpeed: 29, status: 'Within Limit' },
    ]
  },
  {
    id: 'USR-13',
    user: 'Syahmi Reza',
    userId: 'B022110061',
    plate: 'WA 8812 C',
    category: 'Off-Campus Student',
    detections: 13,
    violations: 0,
    status: 'Within Limit',
    highestSpeed: 33,
    latestTime: '12 Aug 2026 · 08:10 AM',
    historyDays: [
      { date: '12 Aug 2026', detections: 5, violations: 0, maxSpeed: 33, status: 'Within Limit' },
      { date: '11 Aug 2026', detections: 4, violations: 0, maxSpeed: 31, status: 'Within Limit' },
      { date: '10 Aug 2026', detections: 4, violations: 0, maxSpeed: 30, status: 'Within Limit' },
    ]
  }
];

// Daily vehicle history records (history by day)
const dailyHistoryData = [
  { date: '12 Aug 2026', label: 'Today', detections: 1284, uniqueUsers: 142, violations: 86, overSpeedCars: 86, withinLimitCars: 1198, complianceRate: 93.3, maxSpeed: 67, avgSpeed: 31.4 },
  { date: '11 Aug 2026', label: 'Yesterday', detections: 1186, uniqueUsers: 138, violations: 78, overSpeedCars: 78, withinLimitCars: 1108, complianceRate: 93.4, maxSpeed: 63, avgSpeed: 30.9 },
  { date: '10 Aug 2026', label: 'Monday', detections: 1240, uniqueUsers: 140, violations: 82, overSpeedCars: 82, withinLimitCars: 1158, complianceRate: 93.4, maxSpeed: 61, avgSpeed: 31.2 },
  { date: '09 Aug 2026', label: 'Sunday', detections: 890, uniqueUsers: 98, violations: 45, overSpeedCars: 45, withinLimitCars: 845, complianceRate: 94.9, maxSpeed: 58, avgSpeed: 29.8 },
  { date: '08 Aug 2026', label: 'Saturday', detections: 720, uniqueUsers: 82, violations: 38, overSpeedCars: 38, withinLimitCars: 682, complianceRate: 94.7, maxSpeed: 56, avgSpeed: 29.4 },
  { date: '07 Aug 2026', label: 'Friday', detections: 1310, uniqueUsers: 145, violations: 94, overSpeedCars: 94, withinLimitCars: 1216, complianceRate: 92.8, maxSpeed: 69, avgSpeed: 32.1 },
  { date: '06 Aug 2026', label: 'Thursday', detections: 1275, uniqueUsers: 141, violations: 88, overSpeedCars: 88, withinLimitCars: 1187, complianceRate: 93.1, maxSpeed: 65, avgSpeed: 31.6 },
];

const systemItems = [
  { name: 'Camera / CAM-01', status: 'Online · 30 FPS', icon: Camera, color: 'var(--mint)' },
  { name: 'Raspberry Pi 4', status: 'Edge Operational', svg: raspberryPiSvg },
  { name: 'Network / WiFi', status: '5.2 GHz · Connected', icon: Wifi, color: 'var(--sage)' },
  { name: 'AWS IoT Core', status: 'MQTT Bridge Active', svg: awsIotCoreSvg },
  { name: 'AWS Lambda', status: 'Event Handler Healthy', svg: awsLambdaSvg },
  { name: 'Amazon DynamoDB', status: 'Low Latency Read/Write', svg: awsDynamoDbSvg },
  { name: 'Amazon S3 Evidence', status: 'Selective Storage Bucket', svg: awsS3Svg },
  { name: 'API Gateway', status: 'REST Endpoint Online', svg: awsApiGatewaySvg },
  { name: 'Amazon Cognito', status: 'JWT Auth Ready', svg: awsCognitoSvg },
  { name: 'CloudFront + S3', status: 'CDN Edge Cached', svg: awsCloudFrontSvg },
  { name: 'Amazon CloudWatch', status: 'Active Metrics Stream', svg: awsCloudWatchSvg },
];

// Dark is the default. The choice lives on <html data-theme>, which the CSS tokens and
// the ASCII scenes both read, and is remembered on this device.
function useTheme() {
  const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f6faf9' : '#171a1f');
    try { localStorage.setItem('campuspeed-theme', theme); } catch { /* private mode: lasts for this visit */ }
  }, [theme]);

  return [theme, () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))];
}

function ThemeToggle({ theme, onToggle }) {
  const label = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
  return (
    <button type="button" className="iconBtn themeToggle" onClick={onToggle} aria-label={label} title={label}>
      {theme === 'light' ? <Moon size={17} strokeWidth={1.75} /> : <Sun size={17} strokeWidth={1.75} />}
    </button>
  );
}

function App() {
  const [theme, toggleTheme] = useTheme();
  const [page, setPage] = useState('Overview');
  const [sidebarOpen, setSidebarOpen] = useState(false); // Mobile drawer
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // Desktop compact
  const [selectedViolation, setSelectedViolation] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [query, setQuery] = useState('');
  const [authenticated, setAuthenticated] = useState(() => sessionStorage.getItem('campuspeed-auth') === 'true');
  const [currentUser, setCurrentUser] = useState(() => sessionStorage.getItem('campuspeed-user') || 'security@utem.edu.my');

  const handleLogin = (email) => {
    sessionStorage.setItem('campuspeed-auth', 'true');
    sessionStorage.setItem('campuspeed-user', email);
    setCurrentUser(email);
    setAuthenticated(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('campuspeed-auth');
    sessionStorage.removeItem('campuspeed-user');
    setAuthenticated(false);
    setPage('Overview');
  };

  if (!authenticated) {
    return <LoginPage onLogin={handleLogin} theme={theme} onToggleTheme={toggleTheme} />;
  }

  const navigateTo = (dest) => {
    setPage(dest);
    setSidebarOpen(false); // Close drawer on mobile
  };

  return (
    <div className="app">
      {/* Mobile Backdrop */}
      {sidebarOpen && <div className="drawerBackdrop" role="presentation" onClick={() => setSidebarOpen(false)} />}

      {/* shadcn/ui Standard Sidebar */}
      <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${sidebarOpen ? 'mobileOpen' : ''}`}>
        <div className="brand">
          <div className="brandMark natureBrandIcon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M12 7V12L15.5 14" stroke="var(--mint)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M18 3C18 3 21 4 21 7C21 10 18 11 18 11" stroke="var(--sage)" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
            </svg>
          </div>
          {(!sidebarCollapsed || sidebarOpen) && (
            <div className="brandText">
              <b className="wordmark">CAMPU<span>SPEED</span><i aria-hidden="true" /></b>
              <small>UTeM Campus Traffic</small>
            </div>
          )}
          <button className="mobileCloseBtn" onClick={() => setSidebarOpen(false)} aria-label="Close navigation">
            <X size={16} />
          </button>
        </div>

        <div className="sidebarContent">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="sidebarGroup">
              {(!sidebarCollapsed || sidebarOpen) && (
                <div className="sidebarGroupLabel">{group.title}</div>
              )}
              <nav className="navMenu">
                {group.items.map(([label, Icon]) => {
                  const isActive = page === label || (label === 'Cost Summary' && page === 'Cost Optimization');
                  return (
                    <button
                      key={label}
                      className={isActive ? 'navBtn active' : 'navBtn'}
                      onClick={() => navigateTo(label)}
                      title={label}
                    >
                      <div className="navIconWrap">
                        <Icon size={16} strokeWidth={1.75} />
                      </div>
                      {(!sidebarCollapsed || sidebarOpen) && <span className="navLabel">{label}</span>}
                    </button>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        <div className="sidebarFooter">
          {(!sidebarCollapsed || sidebarOpen) ? (
            <button
              type="button"
              className="sidebarMinimalStatus"
              onClick={() => navigateTo('System Health')}
              title="CAM-01 Online · 30 FPS · View System Health"
            >
              <span className="footerStatusDot" />
              <div className="sidebarMinimalMeta">
                <b>Node CAM-01</b>
                <span>30 FPS · Edge Active</span>
              </div>
              <ChevronRight size={13} className="sidebarMinimalArrow" />
            </button>
          ) : (
            <div className="sidebarFooterStatus collapsed" title="System Online · CAM-01">
              <span className="footerStatusDot" />
            </div>
          )}
        </div>
      </aside>

      {/* Main App Container */}
      <main className="main">
        {/* Topbar */}
        <header className="topbar">
          <div className="topLeft">
            {/* Hamburger for mobile */}
            <button className="mobileMenuBtn" onClick={() => setSidebarOpen(true)} aria-label="Open navigation menu">
              <Menu size={20} />
            </button>
            {/* Collapse toggle for desktop */}
            <button
              className="iconBtn desktopToggle"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              aria-label="Toggle sidebar collapse"
              title="Toggle sidebar"
            >
              <Menu size={16} />
            </button>
            <div className="pageHeader">
              <div className="pageHeaderTitleRow">
                <h1>{page === 'Cost Optimization' ? 'Cost Summary' : page}</h1>
                <span className="pageHeaderPill">Node CAM-01</span>
              </div>
              <p>{subtitle(page)}</p>
            </div>
          </div>

          <div className="topSearchWrap">
            <Search size={16} strokeWidth={1.75} className="topSearchIcon" />
            <input
              type="text"
              placeholder="Search plate, user, location..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search campus records"
            />
            <span className="topSearchKbd">Ctrl K</span>
          </div>

          <div className="topRight">
            <div className="topStatusPill dark" title="Bandwidth savings via edge computing">
              <Zap size={14} strokeWidth={1.75} />
              <span>93.3% Saved</span>
            </div>
            <div className="topStatusPill live" title="CAM-01 Edge camera operational">
              <span className="livePillDot" />
              <span>CAM-01 Online</span>
            </div>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <div className="topUserProfile">
              <div className="topAvatar">CS</div>
              <div className="topUserInfo">
                <b>UTeM Security</b>
                <span>{currentUser}</span>
              </div>
            </div>
            <button className="topbarExitBtn" onClick={handleLogout} title="Sign Out of Campuspeed Console">
              <LogOut size={15} strokeWidth={2} />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <section className="content">
          {(page === 'Overview') && (
            <Overview setPage={navigateTo} setSelected={setSelectedViolation} />
          )}
          {(page === 'Live Monitoring') && <LiveMonitoring />}
          {(page === 'Violations') && (
            <Violations query={query} setQuery={setQuery} setSelected={setSelectedViolation} />
          )}
          {(page === 'Vehicle Records') && (
            <VehicleRecords onSelectUser={setSelectedUser} onSelectViolation={setSelectedViolation} />
          )}
          {(page === 'Analytics') && <Analytics />}
          {(page === 'Cost Summary' || page === 'Cost Optimization') && <CostSummary />}
          {(page === 'System Health') && <SystemHealth />}
          {(page === 'Settings') && <SettingsPage />}
        </section>
      </main>

      {/* Detail Modals */}
      {selectedViolation && (
        <ViolationModal item={selectedViolation} onClose={() => setSelectedViolation(null)} />
      )}
      {selectedUser && (
        <UserDetailModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
}

function subtitle(page) {
  const m = {
    'Overview': 'Real-time telemetry and campus speed compliance',
    'Live Monitoring': 'Edge video pipeline and radar telemetry',
    'Violations': 'Verified speeding incidents and evidence logs',
    'Vehicle Records': 'Registered campus vehicles and user history',
    'Analytics': 'Speed distributions and traffic trends',
    'Cost Summary': 'Edge inference savings vs cloud streaming',
    'Cost Optimization': 'Edge inference savings vs cloud streaming',
    'System Health': 'Hardware heartbeat and cloud connectivity',
    'Settings': 'Detection thresholds and upload rules',
  };
  return m[page] || '';
}

// --------------------------------------------------------------------------
// 1. OVERVIEW PAGE
// --------------------------------------------------------------------------
function Overview({ setPage, setSelected }) {
  return (
    <div className="overviewView">
      {/* Hero: the campus itself, read as characters */}
      <div className="filkoHeroBanner">
        <div className="heroStage">
          <AsciiField
            scene={heroGate}
            size={6}
            fps={12}
            className="heroGate"
            label="The UTeM main gate, drawn in text characters: cars pass under the canopies while CAM-01 reads their speed, and the LED board cycles through today's figures"
          />
          <div className="filkoHeroContent">
            <h2 className="filkoHeroTitle">
              You've monitored <b>1,284 vehicles</b> today with <b className="heroAccent">93.3% compliance<i className="cursor" aria-hidden="true" /></b>
            </h2>
            <div className="filkoHeroActions">
              <button className="filkoHeroBtn" onClick={() => setPage('Live Monitoring')}>
                <span>View Live Feed</span>
                <span className="btnSquare">
                  <ArrowUpRight size={14} strokeWidth={2.2} />
                </span>
              </button>
              <button className="filkoHeroSecondaryBtn" onClick={() => setPage('Vehicle Records')}>
                User Registry
              </button>
            </div>
            <span className="filkoHeroEyebrow">UTeM Smart Road Monitoring · CAM-01 Active</span>
          </div>
        </div>

        <div className="filkoHeroCards">
          {/* Card 01: car under the radar, seen from above */}
          <button type="button" className="filkoFeatureCard cardLight" onClick={() => setPage('Live Monitoring')} title="Open Live Radar">
            <div className="fCardHead">
              <span className="fCardNum">01</span>
              <span className="fCardLivePill">● LIVE</span>
            </div>
            <div className="fCardBody">
              <h3 className="fCardTitle">Edge Radar</h3>
              <p className="fCardSub">CAM-01 30 FPS</p>
            </div>
            <div className="cardSvgArt">
              <AsciiField scene={heroRadar} size={6} play="hover" />
            </div>
            <div className="fCardFooter">
              <span className="fCardTag">42 km/h (+7)</span>
            </div>
          </button>

          {/* Card 02: 35 km/h zone globe */}
          <button type="button" className="filkoFeatureCard cardYellow" onClick={() => setPage('Violations')} title="View Speeding Incidents">
            <div className="fCardHead">
              <span className="fCardNum">02</span>
              <span className="fCardDarkPill">Enforced</span>
            </div>
            <div className="fCardBody">
              <h3 className="fCardTitle">Speed Limit</h3>
              <p className="fCardSub">35 km/h Zone</p>
            </div>
            <div className="cardSvgArt">
              <AsciiField scene={heroSpeedZone} size={6} play="hover" />
            </div>
            <div className="fCardFooter">
              <span className="fCardTagDark">Main Gate Radar</span>
            </div>
          </button>

          {/* Card 03: edge tower and cloud uplink */}
          <button type="button" className="filkoFeatureCard cardPurple" onClick={() => setPage('Cost Summary')} title="View Bandwidth & Cloud Savings">
            <div className="fCardHead">
              <span className="fCardNum">03</span>
              <span className="fCardLightPill">Optimized</span>
            </div>
            <div className="fCardBody">
              <h3 className="fCardTitle">Cloud IoT</h3>
              <p className="fCardSub">Selective Sync</p>
            </div>
            <div className="cardSvgArt">
              <AsciiField scene={heroCloud} size={6} play="hover" />
            </div>
            <div className="fCardFooter">
              <span className="fCardTagPurple">93.3% Saved (124 MB)</span>
            </div>
          </button>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="kpisGrid">
        <KpiCard
          icon={Car}
          label="Total Vehicles"
          value="1,284"
          sub="+8.2% vs yesterday"
          color="var(--mint)"
        />
        <KpiCard
          icon={AlertTriangle}
          label="Speeding Violations"
          value="86"
          sub="6.7% violation rate"
          color="var(--danger)"
        />
        <KpiCard
          icon={Users}
          label="Monitored Users"
          value="142"
          sub="93.3% compliance rate"
          color="var(--sage)"
        />
        <KpiCard
          icon={Cloud}
          label="Cloud Events Stored"
          value="86"
          sub="93.3% bandwidth saved"
          color="var(--mint)"
        />
      </div>

      {/* 2-Column Main Layout (Matching Reference Design) */}
      <div className="filkoMainGrid">
        {/* Left Column (2/3): Pipeline Stepper & Traffic Chart */}
        <div className="filkoLeftCol">
          {/* Edge Processing Pipeline Stepper */}
          <div className="filkoCard pipelineCard">
            <div className="filkoCardHeader">
              <div>
                <span className="filkoCardEyebrow">Vision Pipeline</span>
                <h3 className="filkoCardTitle">Real-Time Edge Computer Vision</h3>
              </div>
              <div className="filkoProgressWrap">
                <div className="filkoProgressBar">
                  <div className="filkoProgressFill" style={{ width: '100%' }} />
                </div>
                <span className="filkoProgressText">100% Operational</span>
              </div>
            </div>

            <div className="filkoTimeline">
              <div className="tStep">
                <div className="tLine" />
                <div className="tIconBox"><Camera size={16} /></div>
                <div className="tContent">
                  <div className="tHead">
                    <h4>1080p Optical Feed</h4>
                    <span className="tBadge">30 FPS</span>
                  </div>
                  <p>Continuous HD capture on Raspberry Pi 4 gateway at Main Campus Gate.</p>
                </div>
              </div>

              <div className="tStep">
                <div className="tLine" />
                <div className="tIconBox"><Activity size={16} /></div>
                <div className="tContent">
                  <div className="tHead">
                    <h4>Centroid Vehicle Tracker</h4>
                    <span className="tBadge">98.2% Accuracy</span>
                  </div>
                  <p>Multi-frame bounding box trajectory velocity computation and tracking.</p>
                </div>
              </div>

              <div className="tStep">
                <div className="tLine" />
                <div className="tIconBox"><Eye size={16} /></div>
                <div className="tContent">
                  <div className="tHead">
                    <h4>EasyOCR &amp; Permit Classifier</h4>
                    <span className="tBadge">OCR 94.8%</span>
                  </div>
                  <p>Automatic license plate reading and UTeM resident parking sticker validation.</p>
                </div>
              </div>

              <div className="tStep">
                <div className="tLine" />
                <div className="tIconBox"><ShieldCheck size={16} /></div>
                <div className="tContent">
                  <div className="tHead">
                    <h4>Threshold Filter (35 km/h)</h4>
                    <span className="tBadge">Selective</span>
                  </div>
                  <p>Suppresses 93.3% of safe passes locally to prevent cloud bandwidth waste.</p>
                </div>
              </div>

              <div className="tStep finalStep">
                <div className="tIconBox cloud"><Cloud size={16} /></div>
                <div className="tContent">
                  <div className="tHead">
                    <h4>AWS IoT Core Dispatch</h4>
                    <span className="tBadge purple">Dispatched</span>
                  </div>
                  <p>Encrypted MQTT payload dispatch to AWS DynamoDB and S3 evidence store.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hourly Traffic & Compliance Area Chart */}
          <div className="filkoCard">
            <PanelHeader
              title="Hourly Traffic & Compliance"
              subtitle="Campus detection volume across peak hours"
              actionLabel="View Analytics"
              onAction={() => setPage('Analytics')}
            />
            <div className="chartBox">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficTrend} margin={{ top: 10, right: 24, left: -16, bottom: 0 }}>
                  <defs>
                    <GlyphPattern id="vehiclesArea" glyph=":" color="var(--mint)" opacity={0.75} />
                    <GlyphPattern id="violationsArea" glyph="8" color="var(--danger)" opacity={0.9} />
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--line)" />
                  <XAxis dataKey="time" stroke="var(--mute)" fontSize={11} tickLine={false} />
                  <YAxis stroke="var(--mute)" fontSize={11} tickLine={false} />
                  <Tooltip
                    cursor={{ stroke: 'var(--mute)' }}
                    contentStyle={CHART_TOOLTIP}
                  />
                  <Area type="monotone" dataKey="vehicles" name="Vehicles" stroke="var(--mint)" fill="url(#vehiclesArea)" strokeWidth={2.4} />
                  <Area type="monotone" dataKey="violations" name="Violations" stroke="var(--danger)" fill="url(#violationsArea)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column (1/3): Scheduled Incidents & Mini Camera */}
        <div className="filkoRightCol">
          <div className="filkoCard incidentsCard">
            <PanelHeader
              title="Recent Incidents"
              subtitle="Latest verified speeding events"
              actionLabel="View All"
              onAction={() => setPage('Violations')}
            />

            <div className="filkoIncidentList">
              {violationsData.slice(0, 5).map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className="filkoIncidentItem"
                  onClick={() => setSelected(item)}
                  title="Click to view incident details"
                >
                  <div className="fIncMeta">
                    <span className="fIncTime">Today · {item.time}</span>
                    <span className="fIncPlate">{item.plate}</span>
                  </div>
                  <div className="fIncBody">
                    <div className="fIncUserCol">
                      <h4>{item.user}</h4>
                      <p>{item.location}</p>
                    </div>
                    <div className="fIncSpeedCol">
                      <span className="fIncSpeedVal">{item.speed} <small>km/h</small></span>
                      <span className="fIncExcess">+{item.speed - item.limit}</span>
                    </div>
                  </div>
                  <div className="fIncFooter">
                    <span className={`fIncCategory dot-${item.category.toLowerCase().replace(/\s+/g, '-')}`}>
                      ● {item.category}
                    </span>
                    <span className="fIncLink">Review <ArrowUpRight size={12} strokeWidth={2.4} /></span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Live Optical Feed Widget */}
          <div className="filkoCard cameraWidgetCard">
            <LiveCard />
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 2. LIVE MONITORING
// --------------------------------------------------------------------------
function LiveMonitoring() {
  return (
    <div className="livePageLayout">
      <LiveCard large />
      <div className="liveRightSide">
        <div className="glassPanel">
          <PanelHeader title="Edge Vision Pipeline" subtitle="On-device inference chain" />
          <div className="pipelineFlow">
            {[
              ['Camera Sensor', '1080p @ 30 FPS'],
              ['Edge AI Node', 'Raspberry Pi 4'],
              ['Centroid Tracker', 'Delta speed estimate'],
              ['EasyOCR & Permit', 'Plate & sticker match'],
              ['Decision Filter', '35 km/h limit trigger'],
              ['AWS IoT Core', 'Selective MQTT sync'],
            ].map(([title, desc], i, arr) => (
              <div key={title} className="pipeStep">
                <div className="pipeIndex">{i + 1}</div>
                <div className="pipeMeta">
                  <b>{title}</b>
                  <span>{desc}</span>
                </div>
                {i < arr.length - 1 && <ChevronRight size={14} className="pipeArrow" />}
              </div>
            ))}
          </div>
        </div>

        <div className="glassPanel">
          <PanelHeader title="Live Target Telemetry" subtitle="Active detection in CAM-01 zone" />
          <div className="telemetryGrid">
            <div className="telemetryItem">
              <span>Detected Speed</span>
              <b className="dangerText">42 km/h</b>
            </div>
            <div className="telemetryItem">
              <span>Speed Limit</span>
              <b>35 km/h</b>
            </div>
            <div className="telemetryItem">
              <span>License Plate</span>
              <b className="plateMono">MDE 4582</b>
            </div>
            <div className="telemetryItem">
              <span>User / Category</span>
              <b>Ahmad Farhan · Student</b>
            </div>
            <div className="telemetryItem">
              <span>OCR Accuracy</span>
              <b className="successText">94.8%</b>
            </div>
            <div className="telemetryItem">
              <span>Permit Status</span>
              <b className="successText">Green (Resident)</b>
            </div>
          </div>
          <div className="alertNotice">
            <AlertTriangle size={18} />
            <div>
              <b>Speed Threshold Exceeded (+7 km/h)</b>
              <p>Strobe activated · Event payload dispatched to AWS IoT Core.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LiveCard({ large = false }) {
  return (
    <div className="glassPanel liveCardWrap">
      <PanelHeader title="Live Traffic Monitoring" subtitle="CAM-01 Online · 35 km/h speed zone" />
      <div className={`cameraBox modernRadarBox ${large ? 'large' : ''}`}>
        <div className="modernRadarCanvas">
          <AsciiField
            scene={liveRoad}
            size={large ? 7 : 6}
            fps={12}
            className="cameraAscii"
            label="CAM-01 live view: car detected at 96.4% by YOLOv8n, plate MDE 4582, crossing the trigger line at the 35 km/h baseline"
          />

          {/* Top HUD Overlay */}
          <div className="cameraHud">
            <div className="liveIndicator">
              <span className="liveDotPulse" />
              <span>REC · CAM-01</span>
              <span className="hudGateTag">MAIN GATE INBOUND</span>
            </div>
            <div className="speedHud modernOverSpeed">
              <b>42</b>
              <span>km/h</span>
              <span className="speedAlertText">+7 OVER LIMIT</span>
            </div>
          </div>

          {/* Bottom HUD Telemetry Strip */}
          <div className="cameraHudBottom">
            <span className="camMeta triggerNote">TRIGGER LINE · 35 KM/H BASELINE</span>
            <span className="camMeta">1080p @ 30fps · LATENCY: 22ms · RASPBERRY PI 4</span>
            <span className="camMeta">EASYOCR: 94.8% · AWS IOT SYNC READY</span>
          </div>
        </div>
      </div>

      {/* Sensor & Pipeline Health Status Strip */}
      <div className="cameraStatusStrip">
        <StatusItem label="Sensor" val="ACTIVE" good />
        <StatusItem label="EasyOCR" val="READY" good />
        <StatusItem label="Permit" val="VALID" good />
        <StatusItem label="Cloud IoT" val="SENT" good />
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 3. VIOLATIONS PAGE (Capped to 10 users/records per page with pagination)
// --------------------------------------------------------------------------
function Violations({ query, setQuery, setSelected }) {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [pageIndex, setPageIndex] = useState(0);
  const PAGE_SIZE = 10;

  const filtered = useMemo(() => {
    return violationsData.filter((v) => {
      const matchesQuery = (v.plate + v.category + v.location + v.user + v.userId)
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || v.category === categoryFilter;
      return matchesQuery && matchesCategory;
    });
  }, [query, categoryFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE) || 1;
  const currentPageItems = filtered.slice(pageIndex * PAGE_SIZE, (pageIndex + 1) * PAGE_SIZE);

  return (
    <div className="glassPanel">
      <PanelHeader
        title="Speeding Violations"
        subtitle={`${filtered.length} verified incident records`}
      />

      {/* Visual Telemetry & Severity Analytics Banner */}
      <div className="violationsVisualBanner">
        <div className="vVisualCard citationPreviewCard">
          <div className="vVisualCardHead">
            <span className="vVisualBadge red">● Peak Incident Today</span>
            <span className="vVisualTime">14:22:18 · CAM-01</span>
          </div>
          <div className="vCitationBody">
            <div className="vCitationSvgWrap">
              <AsciiField
                scene={peakIncident}
                size={5}
                play="never"
                label="Evidence frame: vehicle detected at 97% confidence, plate WXY 8812"
              />
            </div>
            <div className="vCitationMeta">
              <div className="vCitationPlateRow">
                <span className="plateMono lg">WXY 8812</span>
                <span className="vCitationCategory">Visitor</span>
              </div>
              <div className="vCitationSpeedRow">
                <span className="vSpeedVal">58 <small>km/h</small></span>
                <span className="vExcessTag">+23 OVER LIMIT</span>
              </div>
            </div>
          </div>
        </div>

        <div className="vVisualCard severityDistributionCard">
          <div className="vVisualCardHead">
            <span className="vVisualBadge blue">Severity Breakdown</span>
            <span className="vVisualTotal">86 Total Events</span>
          </div>
          <div className="severityBarsList">
            <div className="sevBarItem">
              <div className="sevBarMeta">
                <span>Minor (36–40 km/h)</span>
                <b>45 (52%)</b>
              </div>
              <div className="sevTrack"><div className="sevFill yellow" style={{ width: '52%' }} /></div>
            </div>
            <div className="sevBarItem">
              <div className="sevBarMeta">
                <span>Moderate (41–50 km/h)</span>
                <b>31 (36%)</b>
              </div>
              <div className="sevTrack"><div className="sevFill orange" style={{ width: '36%' }} /></div>
            </div>
            <div className="sevBarItem">
              <div className="sevBarMeta">
                <span>Severe (&gt; 50 km/h)</span>
                <b>10 (12%)</b>
              </div>
              <div className="sevTrack"><div className="sevFill red" style={{ width: '12%' }} /></div>
            </div>
          </div>
        </div>

        <div className="vVisualCard cameraNodeDistributionCard">
          <div className="vVisualCardHead">
            <span className="vVisualBadge green">Active Radar Nodes</span>
            <span className="vVisualStatus">3 Nodes Online</span>
          </div>
          <div className="cameraNodesList">
            <div className="camNodeRow">
              <div className="camNodeDot active" />
              <div className="camNodeMeta">
                <b>CAM-01 · Main Campus Gate</b>
                <span>35 km/h Zone · 58 incidents</span>
              </div>
            </div>
            <div className="camNodeRow">
              <div className="camNodeDot active" />
              <div className="camNodeMeta">
                <b>CAM-02 · FKEKK Perimeter Loop</b>
                <span>30 km/h Zone · 18 incidents</span>
              </div>
            </div>
            <div className="camNodeRow">
              <div className="camNodeDot active" />
              <div className="camNodeMeta">
                <b>CAM-03 · Kolej Kediaman Road</b>
                <span>25 km/h Zone · 10 incidents</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="tableControls">
        <div className="searchInput">
          <Search size={16} />
          <input
            aria-label="Search violations"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPageIndex(0);
            }}
            placeholder="Search student, matric ID, plate, location..."
          />
        </div>

        <div className="filterGroup">
          <CustomSelect
            value={categoryFilter}
            onChange={(val) => {
              setCategoryFilter(val);
              setPageIndex(0);
            }}
            options={categoryOptions}
            icon={Filter}
          />
          <button className="primaryBtn" onClick={() => alert('Exporting records to CSV...')}>
            Export CSV
          </button>
        </div>
      </div>

      {/* Table capped to 10 */}
      <ViolationTable rows={currentPageItems} onView={setSelected} />

      {/* Pagination Controls */}
      <div className="paginationBar">
        <span className="paginationInfo">
          Showing <b>{filtered.length === 0 ? 0 : pageIndex * PAGE_SIZE + 1}</b>–
          <b>{Math.min((pageIndex + 1) * PAGE_SIZE, filtered.length)}</b> of <b>{filtered.length}</b> records
        </span>
        <div className="paginationButtons">
          <button
            className="pagerBtn"
            disabled={pageIndex === 0}
            onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
          >
            <ChevronLeft size={16} /> Prev
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              className={`pageNumberBtn ${i === pageIndex ? 'active' : ''}`}
              onClick={() => setPageIndex(i)}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="pagerBtn"
            disabled={pageIndex >= totalPages - 1}
            onClick={() => setPageIndex((p) => Math.min(totalPages - 1, p + 1))}
          >
            Next <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ViolationTable({ rows, onView }) {
  if (rows.length === 0) {
    return <div className="emptyState">No matching violation records found.</div>;
  }
  return (
    <div className="tableScrollContainer">
      <table className="customTable">
        <thead>
          <tr>
            <th>Evidence</th>
            <th>Registered User</th>
            <th>Plate</th>
            <th>Category</th>
            <th>Speed</th>
            <th>Limit</th>
            <th>Excess</th>
            <th>Location</th>
            <th>Time</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((v) => (
            <tr key={v.id}>
              <td>
                <div className="vehicleAvatar">
                  <Car size={18} strokeWidth={1.5} />
                </div>
              </td>
              <td>
                <div className="userMetaCell">
                  <b>{v.user}</b>
                  <span>{v.userId}</span>
                </div>
              </td>
              <td>
                <span className="plateMono">{v.plate}</span>
              </td>
              <td>
                <span className="categoryText">{v.category}</span>
              </td>
              <td>
                <b className="dangerText">{v.speed} km/h</b>
              </td>
              <td>{v.limit} km/h</td>
              <td>
                <span className="excessText">+{v.speed - v.limit} km/h</span>
              </td>
              <td>{v.location}</td>
              <td className="timeCell">{v.time}</td>
              <td>
                <button className="secondaryBtn sm" onClick={() => onView(v)}>
                  Review
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --------------------------------------------------------------------------
// 4. VEHICLE RECORDS (Checks ALL cars: over speed & within limit, records by user, daily history)
// --------------------------------------------------------------------------
function VehicleRecords({ onSelectUser, onSelectViolation }) {
  const [viewTab, setViewTab] = useState('users'); // 'users' or 'daily'
  const [speedFilter, setSpeedFilter] = useState('All'); // 'All', 'Over Speed', 'Within Limit'
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [userQuery, setUserQuery] = useState('');
  const [userPageIndex, setUserPageIndex] = useState(0);
  const [selectedDay, setSelectedDay] = useState(null);
  const PAGE_SIZE = 10;

  // Calculate user-level violation stats
  const totalUsers = userVehicleRecords.length;
  const usersWithViolations = userVehicleRecords.filter((u) => u.violations > 0).length;
  const compliantUsers = totalUsers - usersWithViolations;
  const repeatViolators = userVehicleRecords.filter((u) => u.violations > 1).length;

  const filteredUsers = useMemo(() => {
    return userVehicleRecords.filter((u) => {
      const matchText = (u.user + u.userId + u.plate + u.category)
        .toLowerCase()
        .includes(userQuery.toLowerCase());
      const matchSpeed = speedFilter === 'All' || u.status === speedFilter;
      const matchCategory = categoryFilter === 'All' || u.category === categoryFilter;
      return matchText && matchSpeed && matchCategory;
    });
  }, [userQuery, speedFilter, categoryFilter]);

  const totalUserPages = Math.ceil(filteredUsers.length / PAGE_SIZE) || 1;
  const currentUsers = filteredUsers.slice(userPageIndex * PAGE_SIZE, (userPageIndex + 1) * PAGE_SIZE);

  return (
    <div className="vehicleRecordsSection">
      {/* User Violation Intelligence Ribbon */}
      <div className="userViolationSummary">
        <div className="uvStat">
          <div className="uvGlassIconChip uvChipBlue">
            <CircleUser size={24} color="var(--sage)" />
          </div>
          <div>
            <b>{totalUsers}</b>
            <span>Monitored Users</span>
          </div>
        </div>
        <div className="uvDivider" />
        <div className="uvStat">
          <div className="uvGlassIconChip uvChipRed">
            <ShieldAlert size={24} color="var(--danger)" />
          </div>
          <div>
            <b>{usersWithViolations} <small>({((usersWithViolations / totalUsers) * 100).toFixed(1)}%)</small></b>
            <span>Violators</span>
          </div>
        </div>
        <div className="uvDivider" />
        <div className="uvStat">
          <div className="uvGlassIconChip uvChipGreen">
            <CheckCircle2 size={24} color="var(--mint)" />
          </div>
          <div>
            <b>{compliantUsers} <small>({((compliantUsers / totalUsers) * 100).toFixed(1)}%)</small></b>
            <span>Compliant</span>
          </div>
        </div>
        <div className="uvDivider" />
        <div className="uvStat">
          <div className="uvGlassIconChip uvChipAmber">
            <AlertTriangle size={24} color="var(--warn)" />
          </div>
          <div>
            <b>{repeatViolators}</b>
            <span>Repeat (&gt;1)</span>
          </div>
        </div>
      </div>

      {/* Visual Permit & RFID Windscreen Decal Banner */}
      <div className="vehiclePermitVisualStrip">
        {/* Windscreen Decal Simulation SVG */}
        <div className="vPermitCard decalSimulationCard">
          <div className="vPermitHead">
            <span className="vPermitBadge">Official UTeM Vehicle Decal</span>
            <span className="vPermitMeta">RFID 865 MHz · Active</span>
          </div>
          <div className="vDecalWrap">
            <svg viewBox="0 0 280 110" fill="none" className="vDecalSvg">
              {/* Windscreen Glass Texture */}
              <rect x="0" y="0" width="280" height="110" rx="2" fill="var(--ink)" />
              {/* Decal Background */}
              <rect x="15" y="12" width="250" height="86" rx="2" fill="var(--ink-3)" stroke="var(--mint)" strokeWidth="1.5" />
              {/* Header Bar */}
              <rect x="15" y="12" width="250" height="24" rx="2" fill="var(--ink)" />
              <text x="24" y="27" fill="var(--paper)" fontSize="8.5" fontWeight="500" letterSpacing="0.03em">UNIVERSITI TEKNIKAL MALAYSIA MELAKA</text>
              {/* Decal Pass Content */}
              <text x="30" y="55" fill="var(--mint)" fontSize="13" fontWeight="500">KENDERAAN PELAJAR 2024</text>
              <text x="30" y="70" fill="var(--mute)" fontSize="9">NO. SIRI: UTM-24-04918</text>
              <text x="30" y="85" fill="var(--paper)" fontSize="11" fontWeight="500" fontFamily="monospace">MDE 4582</text>

              {/* RFID Antenna Coil Graphic */}
              <circle cx="230" cy="55" r="18" fill="none" stroke="var(--mint)" strokeWidth="1.2" strokeDasharray="3 2" />
              <circle cx="230" cy="55" r="12" fill="none" stroke="var(--mint)" strokeWidth="1.2" />
              <circle cx="230" cy="55" r="4" fill="var(--mint)" />
              <text x="230" y="86" fill="var(--mint)" fontSize="8" fontWeight="500" textAnchor="middle">VERIFIED</text>
            </svg>
          </div>
        </div>

        {/* Fleet Permit Role Distribution */}
        <div className="vPermitCard permitDistributionCard">
          <div className="vPermitHead">
            <span className="vPermitBadge emerald">Campus Fleet Registration</span>
            <span className="vPermitMeta">142 Active Tags</span>
          </div>
          <div className="permitRoleGrid">
            <div className="permitRoleItem">
              <div className="permitRoleMeta">
                <span className="roleTag student">Student (Blue Decal)</span>
                <b>82 Vehicles</b>
              </div>
              <div className="permitRoleProgress"><div className="pFill blue" style={{ width: '58%' }} /></div>
              <span className="permitRoleSub">92.7% Compliance Rate</span>
            </div>
            <div className="permitRoleItem">
              <div className="permitRoleMeta">
                <span className="roleTag staff">Staff / Faculty (Green)</span>
                <b>45 Vehicles</b>
              </div>
              <div className="permitRoleProgress"><div className="pFill green" style={{ width: '31%' }} /></div>
              <span className="permitRoleSub">97.8% Compliance Rate</span>
            </div>
            <div className="permitRoleItem">
              <div className="permitRoleMeta">
                <span className="roleTag visitor">Visitor / Temp (Amber)</span>
                <b>15 Vehicles</b>
              </div>
              <div className="permitRoleProgress"><div className="pFill amber" style={{ width: '11%' }} /></div>
              <span className="permitRoleSub">73.3% Compliance Rate</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container with Switchable Views */}
      <div className="glassPanel">
        <div className="panelTopRow">
          <div>
            <h3>Campus Registry &amp; Compliance</h3>
            <p>Vehicle compliance classifications and audit history</p>
          </div>

          <div className="segmentedTabs">
            <button
              className={`tabItem ${viewTab === 'users' ? 'active' : ''}`}
              onClick={() => setViewTab('users')}
            >
              <Users size={14} /> User Registry
            </button>
            <button
              className={`tabItem ${viewTab === 'daily' ? 'active' : ''}`}
              onClick={() => setViewTab('daily')}
            >
              <Calendar size={14} /> Daily History
            </button>
          </div>
        </div>

        {viewTab === 'users' ? (
          <>
            {/* Filter controls */}
            <div className="tableControls">
              <div className="searchInput">
                <Search size={16} />
                <input
                  aria-label="Search vehicle records"
                  value={userQuery}
                  onChange={(e) => {
                    setUserQuery(e.target.value);
                    setUserPageIndex(0);
                  }}
                  placeholder="Search user, matric/staff ID or plate..."
                />
              </div>

              {/* Speed Category Filter: Over Speed vs Within Limit */}
              <div className="filterButtonGroup">
                <button
                  className={`filterBtn ${speedFilter === 'All' ? 'active' : ''}`}
                  onClick={() => {
                    setSpeedFilter('All');
                    setUserPageIndex(0);
                  }}
                >
                  All ({userVehicleRecords.length})
                </button>
                <button
                  className={`filterBtn danger ${speedFilter === 'Over Speed' ? 'active' : ''}`}
                  onClick={() => {
                    setSpeedFilter('Over Speed');
                    setUserPageIndex(0);
                  }}
                >
                  Over Speed ({usersWithViolations})
                </button>
                <button
                  className={`filterBtn success ${speedFilter === 'Within Limit' ? 'active' : ''}`}
                  onClick={() => {
                    setSpeedFilter('Within Limit');
                    setUserPageIndex(0);
                  }}
                >
                  Within Limit ({compliantUsers})
                </button>
              </div>

              <CustomSelect
                value={categoryFilter}
                onChange={(val) => {
                  setCategoryFilter(val);
                  setUserPageIndex(0);
                }}
                options={categoryOptions}
                icon={Filter}
              />
            </div>

            {/* Users Table capped to 10 */}
            <div className="tableScrollContainer">
              <table className="customTable">
                <thead>
                  <tr>
                    <th>Campus User</th>
                    <th>Vehicle Plate</th>
                    <th>Category</th>
                    <th>Speed Status</th>
                    <th>User Violations</th>
                    <th>Detections</th>
                    <th>Peak Speed</th>
                    <th>Latest Monitored</th>
                    <th>Daily Breakdown</th>
                  </tr>
                </thead>
                <tbody>
                  {currentUsers.map((u) => {
                    const isViolator = u.violations > 0;
                    return (
                      <tr key={u.id}>
                        <td>
                          <div className="userMetaCell">
                            <b>{u.user}</b>
                            <span>{u.userId}</span>
                          </div>
                        </td>
                        <td>
                          <span className="plateMono">{u.plate}</span>
                        </td>
                        <td>
                          <span className="categoryText">{u.category}</span>
                        </td>
                        <td>
                          <span className={`statusTag ${u.status === 'Over Speed' ? 'overSpeed' : 'withinLimit'}`}>
                            {u.status}
                          </span>
                        </td>
                        <td>
                          <span className={isViolator ? 'dangerText' : 'successText'}>
                            {isViolator ? `${u.violations} violation${u.violations > 1 ? 's' : ''}` : 'Clean (0)'}
                          </span>
                        </td>
                        <td>
                          <b>{u.detections}</b> passes
                        </td>
                        <td>
                          <b className={u.highestSpeed > 35 ? 'dangerText' : 'normalSpeedText'}>
                            {u.highestSpeed} km/h
                          </b>
                          {u.highestSpeed > 35 && <small className="excessTag">+{u.highestSpeed - 35}</small>}
                        </td>
                        <td className="timeCell">{u.latestTime}</td>
                        <td>
                          <button className="secondaryBtn sm" onClick={() => onSelectUser(u)}>
                            View Days
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="paginationBar">
              <span className="paginationInfo">
                Showing <b>{filteredUsers.length === 0 ? 0 : userPageIndex * PAGE_SIZE + 1}</b> –{' '}
                <b>{Math.min((userPageIndex + 1) * PAGE_SIZE, filteredUsers.length)}</b> of{' '}
                <b>{filteredUsers.length}</b> users (Capped to 10 per table view)
              </span>
              <div className="paginationButtons">
                <button
                  className="pagerBtn"
                  disabled={userPageIndex === 0}
                  onClick={() => setUserPageIndex((p) => Math.max(0, p - 1))}
                >
                  <ChevronLeft size={16} /> Prev
                </button>
                {Array.from({ length: totalUserPages }).map((_, i) => (
                  <button
                    key={i}
                    className={`pageNumberBtn ${i === userPageIndex ? 'active' : ''}`}
                    onClick={() => setUserPageIndex(i)}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  className="pagerBtn"
                  disabled={userPageIndex >= totalUserPages - 1}
                  onClick={() => setUserPageIndex((p) => Math.min(totalUserPages - 1, p + 1))}
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Feature 4: VEHICLE HISTORY BY DAY */
          <div className="dailyHistoryContainer">
            <div className="sectionSubhead">
              <h4>Daily History Timeline</h4>
              <p>Daily volume, compliance rates, and incident counts.</p>
            </div>

            <div className="dailyGrid">
              {dailyHistoryData.map((day) => (
                <button
                  type="button"
                  key={day.date}
                  className={`dayCard ${selectedDay?.date === day.date ? 'active' : ''}`}
                  onClick={() => setSelectedDay(day)}
                >
                  <div className="dayCardHeader">
                    <div>
                      <span className="dayLabel">{day.label}</span>
                      <h4>{day.date}</h4>
                    </div>
                    <span className="dayCompliance">
                      <b>{day.complianceRate}%</b> compliant
                    </span>
                  </div>

                  <div className="dayMetrics">
                    <div className="dayMetricItem">
                      <span>Total Passes</span>
                      <b>{day.detections.toLocaleString()}</b>
                    </div>
                    <div className="dayMetricItem">
                      <span>Unique Users</span>
                      <b>{day.uniqueUsers}</b>
                    </div>
                    <div className="dayMetricItem">
                      <span>Within Limit</span>
                      <b className="successText">{day.withinLimitCars.toLocaleString()}</b>
                    </div>
                    <div className="dayMetricItem">
                      <span>Over Speed</span>
                      <b className="dangerText">{day.overSpeedCars.toLocaleString()}</b>
                    </div>
                  </div>

                  <div className="daySpeedBar">
                    <div
                      className="speedProgressSafe"
                      style={{ width: `${day.complianceRate}%` }}
                      title={`${day.complianceRate}% Within Limit`}
                    />
                    <div
                      className="speedProgressViolation"
                      style={{ width: `${(100 - parseFloat(day.complianceRate)).toFixed(1)}%` }}
                      title={`${(100 - parseFloat(day.complianceRate)).toFixed(1)}% Over Speed`}
                    />
                  </div>

                  <div className="dayCardFooter">
                    <span>Peak Speed: <b>{day.maxSpeed} km/h</b></span>
                    <span>Avg: <b>{day.avgSpeed} km/h</b></span>
                  </div>
                </button>
              ))}
            </div>

            {selectedDay && (
              <div className="selectedDayDrawer">
                <div className="drawerHead">
                  <div>
                    <span className="eyebrow">DAY AUDIT LOG</span>
                    <h3>{selectedDay.date} ({selectedDay.label})</h3>
                  </div>
                  <button className="iconBtn" onClick={() => setSelectedDay(null)} aria-label="Close day breakdown">
                    <X size={18} />
                  </button>
                </div>
                <div className="dayAuditStats">
                  <div className="auditBox">
                    <span>Total Passes</span>
                    <b>{selectedDay.detections}</b>
                  </div>
                  <div className="auditBox">
                    <span>Compliance Rate</span>
                    <b className="successText">{selectedDay.complianceRate}%</b>
                  </div>
                  <div className="auditBox">
                    <span>Over Speed Incidents</span>
                    <b className="dangerText">{selectedDay.overSpeedCars}</b>
                  </div>
                  <div className="auditBox">
                    <span>Active Users</span>
                    <b>{selectedDay.uniqueUsers}</b>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 5. COST SUMMARY (Executive Summary Mode)
// --------------------------------------------------------------------------
function CostSummary() {
  return (
    <div className="costSummaryView">
      {/* Executive Summary Header */}
      <div className="costSummaryHero">
        <div className="summaryLeft">
          <span className="sectionEyebrow">Cloud Architecture</span>
          <h2>93.3% Cloud Bandwidth Reduction</h2>
          <p>
            Edge vision computes speed and reads plates locally. Only confirmed speeding violations trigger selective AWS IoT storage.
          </p>
        </div>
        <div className="summaryStatCard">
          <span className="summaryStatValue">93.3%</span>
          <span className="summaryStatLabel">Bandwidth Saved</span>
        </div>
      </div>

      {/* High-Impact Executive KPI Metrics */}
      <div className="kpisGrid">
        <KpiCard
          icon={Activity}
          label="Edge Events Processed"
          value="1,284"
          sub="100% on-device inference"
          color="var(--mint)"
        />
        <KpiCard
          icon={Cloud}
          label="Cloud Events Stored"
          value="86"
          sub="6.7% selective upload ratio"
          color="var(--sage)"
        />
        <KpiCard
          icon={Database}
          label="Selective Storage"
          value="124"
          unit="MB"
          sub="vs 1.80 GB continuous stream"
          color="var(--sage)"
        />
        <KpiCard
          icon={CircleDollarSign}
          label="Est. Monthly AWS Cost"
          value="$6.20"
          sub="Saved $36.30 vs continuous"
          color="var(--warn)"
        />
      </div>

      {/* Cloud vs Edge Architecture Visual Pipeline Diagram */}
      <div className="costArchitectureVisualCard">
        <div className="costArchCardHead">
          <div>
            <span className="vVisualBadge blue">System Architecture Pipeline</span>
            <h3 className="costArchTitle">Continuous Video Cloud Streaming vs. CAMPUSPEED Selective Edge Sync</h3>
          </div>
          <span className="vVisualBadge green">85.4% Cost Reduction</span>
        </div>

        <div className="costArchSvgWrap">
          <svg viewBox="0 0 920 220" fill="none" className="costArchSvg">
            {/* Left Source Node: Camera */}
            <g transform="translate(15, 70)">
              <rect x="0" y="0" width="142" height="80" rx="2" fill="var(--ink)" stroke="var(--line-strong)" />
              <rect x="10" y="14" width="28" height="28" rx="2" fill="var(--ink-3)" />
              <circle cx="24" cy="28" r="6" fill="var(--mint)" />
              <text x="44" y="26" fill="var(--paper)" fontSize="11" fontWeight="500">CAM-01 Optical</text>
              <text x="44" y="38" fill="var(--mute)" fontSize="9">1080p @ 30 FPS</text>
              <rect x="10" y="52" width="122" height="18" rx="2" fill="var(--ink-3)" />
              <text x="16" y="64" fill="var(--mint)" fontSize="9" fontWeight="500">1,284 Vehicles / day</text>
            </g>

            {/* UPPER PATH: TRADITIONAL CONTINUOUS STREAM */}
            <g transform="translate(170, 20)">
              <path d="M0 70 C50 70 50 25 100 25 H480" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="6 4" />
              <polygon points="480,25 473,21 473,29" fill="var(--danger)" />
              
              <rect x="210" y="13" width="132" height="24" rx="2" fill="var(--ink-2)" stroke="var(--danger)" />
              <text x="220" y="28.5" fill="var(--danger)" fontSize="9" fontWeight="500">Continuous 1.80 GB / day</text>

              <g transform="translate(490, -5)">
                <rect x="0" y="0" width="230" height="60" rx="2" fill="var(--danger-wash)" stroke="var(--danger)" />
                <text x="14" y="20" fill="var(--danger)" fontSize="11" fontWeight="500">AWS EC2 + S3 Full Bucket</text>
                <text x="14" y="34" fill="var(--danger)" fontSize="9">Cloud Vision Inference &amp; Streaming</text>
                <text x="14" y="48" fill="var(--danger)" fontSize="12" fontWeight="500">$42.50 / month</text>
                <rect x="158" y="39" width="60" height="16" rx="2" fill="var(--danger-wash)" />
                <text x="164" y="50" fill="var(--danger)" fontSize="8" fontWeight="500">HEAVY BILL</text>
              </g>
            </g>

            {/* LOWER PATH: CAMPUSPEED SELECTIVE EDGE */}
            <g transform="translate(170, 100)">
              <path d="M0 25 C50 25 50 65 100 65 H220" stroke="var(--mint)" strokeWidth="2.5" />
              <polygon points="220,65 213,61 213,69" fill="var(--mint)" />

              <g transform="translate(230, 35)">
                <rect x="0" y="0" width="190" height="60" rx="2" fill="var(--ink)" stroke="var(--mint)" />
                <text x="12" y="20" fill="var(--mint)" fontSize="11" fontWeight="500">Raspberry Pi 4 Edge Inference</text>
                <text x="12" y="34" fill="var(--paper)" fontSize="9">Local Speed (18ms) + OCR Plate</text>
                <rect x="12" y="40" width="166" height="15" rx="2" fill="var(--ink-3)" />
                <text x="18" y="51" fill="var(--mint)" fontSize="8" fontWeight="500">Compliant Cars Discarded (0 KB)</text>
              </g>

              <path d="M420 65 H480" stroke="var(--mint)" strokeWidth="2.5" strokeDasharray="4 3" />
              <polygon points="480,65 473,61 473,69" fill="var(--mint)" />

              <rect x="428" y="42" width="44" height="16" rx="2" fill="var(--mint-wash)" stroke="var(--mint)" />
              <text x="436" y="53" fill="var(--mint)" fontSize="8" fontWeight="500">124 MB</text>

              <g transform="translate(490, 35)">
                <rect x="0" y="0" width="230" height="60" rx="2" fill="var(--mint-wash)" stroke="var(--mint)" />
                <text x="14" y="20" fill="var(--mint)" fontSize="11" fontWeight="500">AWS IoT Core + S3 Snapshots</text>
                <text x="14" y="34" fill="var(--mint)" fontSize="9">Only 86 Speeding Evidence Events</text>
                <text x="14" y="48" fill="var(--mint)" fontSize="12" fontWeight="500">$6.20 / month</text>
                <rect x="150" y="39" width="68" height="16" rx="2" fill="var(--mint-wash)" />
                <text x="156" y="50" fill="var(--mint)" fontSize="8" fontWeight="500">85% SAVINGS</text>
              </g>
            </g>
          </svg>
        </div>
      </div>

      {/* Side-by-Side Summary Comparison */}
      <div className="twoColLayout">
        {/* Architecture Comparison */}
        <div className="glassPanel">
          <PanelHeader title="Storage Architecture Comparison" subtitle="Continuous video streaming vs selective edge IoT persistence" />
          <div className="comparisonCards">
            <div className="archCard bad">
              <div className="archHead">
                <div className="archTitleWrap">
                  <AlertTriangle size={17} className="dangerText" />
                  <b>Continuous Video Upload</b>
                </div>
                <span className="archTypeLabel dangerText">Unfiltered</span>
              </div>
              <ul className="archPoints">
                <li>Continuous 24/7 video stream to AWS S3</li>
                <li>Cloud-based computer vision compute (EC2/ECS)</li>
                <li>1.80 GB daily storage accumulation</li>
                <li>Estimated AWS bill: <b>$42.50 / month</b></li>
              </ul>
            </div>

            <div className="archCard good">
              <div className="archHead">
                <div className="archTitleWrap">
                  <CheckCircle2 size={17} className="successText" />
                  <b>CAMPUSPEED Selective Edge</b>
                </div>
                <span className="archTypeLabel successText">Optimized</span>
              </div>
              <ul className="archPoints">
                <li>Real-time speed & plate detection on Raspberry Pi</li>
                <li>Zero upload for safe/compliant vehicles</li>
                <li>Only 124 MB daily storage for violation evidence</li>
                <li>Estimated AWS bill: <b>$6.20 / month</b> (85% reduction)</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Visual Storage Meter & Key Findings */}
        <div className="glassPanel">
          <PanelHeader title="Storage Utilization" subtitle="Daily persistent storage consumption" />
          <div className="summaryMeterWrap">
            <div className="meterItem">
              <div className="meterMeta">
                <span>Continuous Cloud Storage</span>
                <b>1.80 GB / day (100%)</b>
              </div>
              <div className="meterTrack">
                <div className="meterBar red" style={{ width: '100%' }} />
              </div>
            </div>

            <div className="meterItem">
              <div className="meterMeta">
                <span>Selective Edge Storage</span>
                <b className="successText">124 MB / day (6.9%)</b>
              </div>
              <div className="meterTrack">
                <div className="meterBar good" style={{ width: '6.9%' }} />
              </div>
            </div>
          </div>

          <div className="summaryTakeawayBox">
            <ShieldCheck size={18} />
            <div>
              <b>AWS Cost Optimization Pillar</b>
              <p>
                Local inference stores only confirmed violation evidence, keeping campus cloud costs minimal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 6. ANALYTICS
// --------------------------------------------------------------------------
function Analytics() {
  const speedRanges = [
    { r: '0–20', n: 84 },
    { r: '21–30', n: 395 },
    { r: '31–35', n: 454 },
    { r: '36–45', n: 246 },
    { r: '46–55', n: 81 },
    { r: '56+', n: 24 },
  ];
  const categoryViol = [
    { name: 'On-Campus Student', v: 32 },
    { name: 'Off-Campus Student', v: 24 },
    { name: 'Staff', v: 18 },
    { name: 'Visitor', v: 12 },
  ];

  return (
    <div className="analyticsView">
      <div className="kpisGrid">
        <KpiCard icon={Clock} label="Peak Hour" value="4–5 PM" sub="15 events · Afternoon" color="var(--sage)" />
        <KpiCard icon={Users} label="Top Violator Group" value="Students" sub="56 total incidents" color="var(--danger)" />
        <KpiCard icon={Gauge} label="Avg. Excess Speed" value="+12.8" unit="km/h" sub="Above 35 km/h limit" color="var(--warn)" />
        <KpiCard icon={Zap} label="Peak Violation" value="67" unit="km/h" sub="+32 km/h · Main Road" color="var(--danger)" />
      </div>

      {/* Visual Campus Speed Zones & Coverage Schematic */}
      <div className="analyticsZoneMapBanner">
        <div className="aZoneCard">
          <div className="aZoneCardHead">
            <span className="vVisualBadge blue">Campus Radar Topology</span>
            <span className="vVisualTime">3 Optical Speed Zones Active</span>
          </div>
          <div className="aZoneSvgWrap">
            <svg viewBox="0 0 540 120" fill="none" className="aZoneSvg">
              {/* Campus Roads Topology */}
              <path d="M30 60 C120 60 160 30 250 30 C340 30 380 90 510 90" stroke="var(--line-strong)" strokeWidth="18" strokeLinecap="round" />
              <path d="M30 60 C120 60 160 30 250 30 C340 30 380 90 510 90" stroke="var(--ink-3)" strokeWidth="14" strokeLinecap="round" />
              <path d="M30 60 C120 60 160 30 250 30 C340 30 380 90 510 90" stroke="var(--mute)" strokeWidth="1.5" strokeDasharray="8 8" />

              {/* Zone 1: Main Gate */}
              <circle cx="100" cy="55" r="24" fill="var(--mint)" fillOpacity="0.18" stroke="var(--mint)" strokeWidth="1.5" />
              <circle cx="100" cy="55" r="5" fill="var(--mint)" />
              <rect x="55" y="85" width="90" height="28" rx="2" fill="var(--ink-2)" stroke="var(--line-strong)" />
              <text x="65" y="98" fill="var(--paper)" fontSize="9" fontWeight="500">CAM-01 Gate</text>
              <text x="65" y="108" fill="var(--mint)" fontSize="8" fontWeight="500">35 km/h · 86% Ok</text>

              {/* Zone 2: Faculty Loop */}
              <circle cx="270" cy="35" r="20" fill="var(--mint)" fillOpacity="0.15" stroke="var(--mint)" strokeWidth="1.5" />
              <circle cx="270" cy="35" r="5" fill="var(--mint)" />
              <rect x="225" y="65" width="90" height="28" rx="2" fill="var(--ink-2)" stroke="var(--line-strong)" />
              <text x="235" y="78" fill="var(--paper)" fontSize="9" fontWeight="500">CAM-02 FKEKK</text>
              <text x="235" y="88" fill="var(--mint)" fontSize="8" fontWeight="500">30 km/h · 94% Ok</text>

              {/* Zone 3: Kolej Kediaman */}
              <circle cx="440" cy="85" r="18" fill="var(--mint)" fillOpacity="0.15" stroke="var(--mint)" strokeWidth="1.5" />
              <circle cx="440" cy="85" r="5" fill="var(--mint)" />
              <rect x="395" y="15" width="90" height="28" rx="2" fill="var(--ink-2)" stroke="var(--line-strong)" />
              <text x="405" y="28" fill="var(--paper)" fontSize="9" fontWeight="500">CAM-03 Hostels</text>
              <text x="405" y="38" fill="var(--mint)" fontSize="8" fontWeight="500">25 km/h · 98% Ok</text>
            </svg>
          </div>
        </div>

        {/* Speed Distribution Bell Curve Graphic */}
        <div className="aZoneCard bellCurveCard">
          <div className="aZoneCardHead">
            <span className="vVisualBadge green">Compliance Distribution</span>
            <span className="vVisualTime">Avg. Speed 31.8 km/h</span>
          </div>
          <div className="bellSvgWrap">
            <svg viewBox="0 0 320 120" fill="none" className="bellSvg">
              <defs><GlyphPattern id="bellGlyphs" glyph=":" color="var(--mint)" opacity={0.6} /></defs>
              {/* Speed Bell Curve */}
              <path d="M20 100 Q80 100 120 70 Q160 15 190 70 Q230 100 300 100" fill="none" stroke="var(--mint)" strokeWidth="2.5" />
              <path d="M20 100 Q80 100 120 70 Q160 15 190 70 Q230 100 300 100 L300 105 L20 105 Z" fill="url(#bellGlyphs)" />

              {/* 35 km/h Threshold Line */}
              <line x1="190" y1="15" x2="190" y2="105" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />
              <rect x="160" y="8" width="60" height="16" rx="2" fill="var(--danger)" />
              <text x="190" y="19" fill="var(--ink)" fontSize="8" fontWeight="500" textAnchor="middle">LIMIT 35</text>

              {/* Safe Zone vs Violation Zone */}
              <text x="24" y="58" fill="var(--mint)" fontSize="9" fontWeight="500">SAFE (93.3%)</text>
              <text x="212" y="58" fill="var(--danger)" fontSize="9" fontWeight="500">VIOLATION (6.7%)</text>
            </svg>
          </div>
        </div>
      </div>

      <div className="twoColLayout">
        <div className="glassPanel">
          <PanelHeader title="Speed Distribution" subtitle="Vehicle count by speed bracket (km/h)" />
          <div className="chartBox">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={speedRanges}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--line)" />
                <XAxis dataKey="r" stroke="var(--mute)" fontSize={11} />
                <YAxis stroke="var(--mute)" fontSize={11} />
                <Tooltip
                  cursor={{ fill: 'var(--line)' }}
                  contentStyle={CHART_TOOLTIP}
                />
                <defs>
                  <GlyphPattern id="speedBars" glyph="8" color="var(--mint)" />
                </defs>
                <Bar dataKey="n" name="Vehicles" fill="url(#speedBars)" stroke="var(--mint)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glassPanel">
          <PanelHeader title="Violations by Category" subtitle="Distribution across campus roles" />
          <div className="chartBox">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryViol} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--line)" />
                <XAxis type="number" stroke="var(--mute)" fontSize={11} />
                <YAxis dataKey="name" type="category" width={152} stroke="var(--mute)" fontSize={11} />
                <Tooltip
                  cursor={{ fill: 'var(--line)' }}
                  contentStyle={CHART_TOOLTIP}
                />
                <defs>
                  <GlyphPattern id="categoryBars" glyph="8" color="var(--danger)" />
                </defs>
                <Bar dataKey="v" name="Violations" fill="url(#categoryBars)" stroke="var(--danger)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 7. SYSTEM HEALTH
// --------------------------------------------------------------------------
function SystemHealth() {
  return (
    <div className="healthView">
      <div className="systemStatusBanner">
        <ShieldCheck size={24} className="successText" />
        <div>
          <b>All Systems Operational</b>
          <span>Heartbeat 4s ago · CAM-01 Edge Node</span>
        </div>
        <span className="healthStatusText">Stable · 30 FPS</span>
      </div>

      <div className="servicesGrid">
        {systemItems.map((item) => (
          <div className="serviceCard" key={item.name}>
            <div className="serviceIconWrap">
              {item.svg ? (
                <img src={item.svg} alt={item.name} className="serviceSvgIcon" width={22} height={22} />
              ) : (
                <item.icon size={19} style={{ color: item.color }} />
              )}
            </div>
            <div className="serviceMeta">
              <b>{item.name}</b>
              <span>{item.status}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="kpisGrid">
        <KpiCard icon={Activity} label="Pi Uptime" value="6h 42m" sub="Raspberry Pi 4 Model B" color="var(--mint)" />
        <KpiCard icon={Server} label="CPU Load" value="38" unit="%" sub="4 Cores active" color="var(--sage)" />
        <KpiCard icon={Database} label="RAM Usage" value="54" unit="%" sub="2.1 / 4.0 GB" color="var(--sage)" />
        <KpiCard icon={Zap} label="Core Temp" value="48" unit="°C" sub="Thermal normal" color="var(--warn)" />
      </div>

      {/* Visual Hardware Schematic & Pinout Diagram */}
      <div className="hardwareSchematicVisualCard">
        <div className="hSchematicHead">
          <div>
            <span className="vVisualBadge blue">Hardware Topology</span>
            <h3 className="hSchematicTitle">Raspberry Pi 4 Model B (4GB) · Node CAM-01 Schematic</h3>
          </div>
          <span className="vVisualBadge green">● All Peripherals Synced</span>
        </div>

        <div className="hSchematicSvgWrap">
          <svg viewBox="0 0 880 180" fill="none" className="hSchematicSvg">
            <defs><GlyphPattern id="pcbGlyphs" glyph=":" color="var(--mint)" opacity={0.22} /></defs>
            {/* Raspberry Pi Green PCB Board */}
            <rect x="20" y="15" width="840" height="150" rx="2" fill="var(--ink)" stroke="var(--line-strong)" strokeWidth="2" />
            <rect x="26" y="21" width="828" height="138" rx="2" fill="url(#pcbGlyphs)" stroke="var(--emerald)" strokeWidth="1" />

            {/* GPIO 40-Pin Header */}
            <g transform="translate(60, 46)">
              <rect x="0" y="0" width="220" height="22" rx="2" fill="var(--ink)" stroke="var(--line-strong)" />
              {Array.from({ length: 20 }).map((_, i) => (
                <circle key={i} cx={10 + i * 10.5} cy={7} r="2" fill="var(--sage)" />
              ))}
              {Array.from({ length: 20 }).map((_, i) => (
                <circle key={i} cx={10 + i * 10.5} cy={15} r="2" fill="var(--sage)" />
              ))}
              <text x="0" y="-6" fill="var(--mute)" fontSize="9" fontWeight="500">40-Pin GPIO (Radar Trigger Active)</text>
            </g>

            {/* Broadcom BCM2711 Quad Core CPU */}
            <g transform="translate(340, 45)">
              <rect x="0" y="0" width="100" height="80" rx="2" fill="var(--ink)" stroke="var(--line-strong)" strokeWidth="1.5" />
              <rect x="8" y="8" width="84" height="64" rx="2" fill="var(--ink-3)" />
              <text x="50" y="32" fill="var(--paper)" fontSize="10" fontWeight="500" textAnchor="middle">BROADCOM</text>
              <text x="50" y="46" fill="var(--mint)" fontSize="9" fontWeight="500" textAnchor="middle">BCM2711</text>
              <text x="50" y="60" fill="var(--mint)" fontSize="9" fontWeight="500" textAnchor="middle">48°C · 38% Load</text>
            </g>

            {/* CSI Camera Port (Sony IMX219 Ribbon) */}
            <g transform="translate(480, 50)">
              <rect x="0" y="-4" width="80" height="80" rx="2" fill="var(--ink-3)" stroke="var(--mint)" />
              <line x1="10" y1="20" x2="70" y2="20" stroke="var(--mint)" strokeWidth="3" />
              <line x1="10" y1="30" x2="70" y2="30" stroke="var(--mint)" strokeWidth="3" />
              <line x1="10" y1="40" x2="70" y2="40" stroke="var(--mint)" strokeWidth="3" />
              <text x="40" y="58" fill="var(--mint)" fontSize="9" fontWeight="500" textAnchor="middle">CSI CAMERA</text>
              <text x="40" y="68" fill="var(--mute)" fontSize="8" textAnchor="middle">IMX219 30 FPS</text>
            </g>

            {/* Gigabit Ethernet & Dual USB 3.0 Ports */}
            <g transform="translate(680, 35)">
              <rect x="0" y="0" width="70" height="45" rx="2" fill="var(--ink-3)" stroke="var(--line-strong)" />
              <text x="35" y="24" fill="var(--paper)" fontSize="9" fontWeight="500" textAnchor="middle">GbE RJ45</text>
              <text x="35" y="36" fill="var(--mint)" fontSize="8" fontWeight="500" textAnchor="middle">24ms Ping</text>

              <rect x="80" y="0" width="70" height="45" rx="2" fill="var(--ink)" stroke="var(--mint)" />
              <text x="115" y="24" fill="var(--mint)" fontSize="9" fontWeight="500" textAnchor="middle">USB 3.0</text>
              <text x="115" y="36" fill="var(--paper)" fontSize="8" textAnchor="middle">Storage Aux</text>
            </g>

            {/* MicroSD Slot */}
            <g transform="translate(60, 95)">
              <rect x="0" y="0" width="110" height="45" rx="2" fill="var(--ink)" stroke="var(--line-strong)" />
              <text x="12" y="20" fill="var(--paper)" fontSize="9" fontWeight="500">MicroSD Storage</text>
              <text x="12" y="34" fill="var(--mint)" fontSize="9">14.2 GB / 32 GB Free</text>
            </g>

            {/* Status LEDs */}
            <g transform="translate(186, 110)">
              <circle cx="10" cy="10" r="4" fill="var(--danger)" />
              <text x="20" y="13" fill="var(--mute)" fontSize="9">PWR (3.3V)</text>
              <circle cx="80" cy="10" r="4" fill="var(--mint)" />
              <text x="90" y="13" fill="var(--mute)" fontSize="9">ACT (IO OK)</text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 8. SETTINGS
// --------------------------------------------------------------------------
function SettingsPage() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="settingsView">
      {/* Visual Optical Radar Calibration Zone Graphic */}
      <div className="settingsCalibrationVisualCard">
        <div className="sCalibHead">
          <div>
            <span className="vVisualBadge blue">Optical Radar Geometry</span>
            <h3 className="sCalibTitle">Camera Installation Geometry &amp; Virtual Trap Trigger Zone</h3>
          </div>
          <span className="vVisualBadge green">Calibrated · 0.05m Accuracy</span>
        </div>

        <div className="sCalibSvgWrap">
          <svg viewBox="0 0 880 160" fill="none" className="sCalibSvg">
            <defs><GlyphPattern id="fovGlyphs" glyph=":" color="var(--mint)" opacity={0.6} /></defs>
            {/* Ground Road Surface */}
            <line x1="40" y1="130" x2="840" y2="130" stroke="var(--line-strong)" strokeWidth="4" />
            <line x1="40" y1="130" x2="840" y2="130" stroke="var(--mute)" strokeWidth="2" strokeDasharray="16 16" />

            {/* Camera Mounting Pole */}
            <line x1="120" y1="130" x2="120" y2="25" stroke="var(--slate)" strokeWidth="5" />
            <rect x="110" y="20" width="20" height="15" rx="2" fill="var(--ink)" stroke="var(--mint)" strokeWidth="1.5" />
            <circle cx="120" cy="27" r="4" fill="var(--mint)" />
            <text x="120" y="12" fill="var(--mint)" fontSize="10" fontWeight="500" textAnchor="middle">CAM-01 (H: 4.5m)</text>

            {/* FOV Cone & Tilt Angle */}
            <polygon points="120,27 340,130 680,130" fill="url(#fovGlyphs)" />
            <line x1="120" y1="27" x2="340" y2="130" stroke="var(--mint)" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="120" y1="27" x2="680" y2="130" stroke="var(--mint)" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Virtual Speed Trap Baseline at 20m */}
            <line x1="480" y1="84" x2="480" y2="137" stroke="var(--danger)" strokeWidth="2.5" />
            <rect x="440" y="62" width="80" height="22" rx="2" fill="var(--danger)" />
            <text x="480" y="76.5" fill="var(--ink)" fontSize="9" fontWeight="500" textAnchor="middle">TRIGGER LINE</text>

            {/* Distance Markers */}
            <text x="340" y="148" fill="var(--mute)" fontSize="9" fontWeight="500" textAnchor="middle">15m Mark</text>
            <text x="480" y="148" fill="var(--danger)" fontSize="9" fontWeight="500" textAnchor="middle">20m (Baseline)</text>
            <text x="680" y="148" fill="var(--mute)" fontSize="9" fontWeight="500" textAnchor="middle">35m Mark</text>

            {/* Tilt Angle Arc */}
            <path d="M120 50 A 25 25 0 0 1 142 42" stroke="var(--warn)" strokeWidth="2" fill="none" />
            <text x="106" y="56" fill="var(--warn)" fontSize="9" fontWeight="500" textAnchor="end">Tilt: 28°</text>

            {/* Target Car in Zone */}
            <g transform="translate(435, 105)">
              <rect x="0" y="0" width="45" height="22" rx="2" fill="var(--ink)" stroke="var(--mint)" strokeWidth="1" />
              <rect x="6" y="4" width="16" height="12" rx="2" fill="var(--ink-3)" />
              <circle cx="10" cy="22" r="3" fill="var(--ink)" />
              <circle cx="35" cy="22" r="3" fill="var(--ink)" />
              <circle cx="43" cy="11" r="2" fill="var(--mint)" />
            </g>
          </svg>
        </div>
      </div>

      <div className="settingsGrid">
      <div className="glassPanel">
        <PanelHeader title="Speed Parameters" subtitle="Location and threshold configuration" />
        <label className="fieldLabel">
          Speed Limit (km/h)
          <div className="inputUnit">
            <input defaultValue="35" type="number" />
            <span>km/h</span>
          </div>
        </label>
        <label className="fieldLabel">
          Camera Node ID
          <input defaultValue="CAM-01" className="fullInput" />
        </label>
        <label className="fieldLabel">
          Location
          <input defaultValue="UTeM Main Campus Road" className="fullInput" />
        </label>
        <button
          className="primaryBtn"
          onClick={() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
          }}
        >
          {saved ? (
            <>
              <Check size={14} strokeWidth={2.5} /> Settings Saved
            </>
          ) : (
            'Save Parameters'
          )}
        </button>
      </div>

      <div className="glassPanel">
        <PanelHeader title="Edge & Upload Rules" subtitle="Inference and cloud synchronization triggers" />
        <ToggleItem label="Upload Violations Only" desc="Skip non-speeding vehicles" defaultChecked />
        <ToggleItem label="EasyOCR Plate Recognition" desc="Run on-device plate character reading" defaultChecked />
        <ToggleItem label="UTeM Sticker Classifier" desc="Identify student, staff & visitor roles" defaultChecked />
        <ToggleItem label="Hardware Strobe Light" desc="Trigger visual warning on excess speed" defaultChecked />
      </div>
    </div>
  </div>
  );
}

// --------------------------------------------------------------------------
// MODALS & DETAIL SHEETS
// --------------------------------------------------------------------------
function ViolationModal({ item, onClose }) {
  const evidence = useMemo(
    () => citationScene({ tag: 'Speeding · 96%', plate: item.plate, zoom: 1.02 }),
    [item.plate]
  );
  return (
    <div className="modalBackdrop" role="presentation" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="glassModal">
        <div className="modalHeader">
          <div>
            <span className="eyebrow">Incident Record</span>
            <h2>{item.id}</h2>
          </div>
          <button className="iconBtn" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <div className="modalBodyGrid">
          <div className="modalEvidenceWrap">
            <div className="evidenceCanvas">
              <AsciiField
                scene={evidence}
                size={6}
                play="never"
                label={`Evidence frame: speeding vehicle, plate ${item.plate}, 96% confidence`}
              />
            </div>
            <div className="evidenceCaption">
              CAM-01 Edge Vision · AWS S3 Stored
            </div>
          </div>

          <div className="modalInfoList">
            <InfoRow label="Registered User" val={item.user} />
            <InfoRow label="Student / Staff ID" val={item.userId} />
            <InfoRow label="Vehicle Plate" val={item.plate} />
            <InfoRow label="Category" val={item.category} />
            <InfoRow label="Detected Speed" val={`${item.speed} km/h`} highlight />
            <InfoRow label="Speed Limit" val={`${item.limit} km/h`} />
            <InfoRow label="Speed Excess" val={`+${item.speed - item.limit} km/h`} highlight />
            <InfoRow label="Incident Time" val={item.time} />
            <InfoRow label="Location" val={item.location} />
          </div>
        </div>
      </div>
    </div>
  );
}

function UserDetailModal({ user, onClose }) {
  return (
    <div className="modalBackdrop" role="presentation" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="glassModal">
        <div className="modalHeader">
          <div>
            <span className="eyebrow">User Profile</span>
            <h2>{user.user}</h2>
          </div>
          <button className="iconBtn" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <div className="userProfileSummary">
          <div className="userSummaryItem">
            <span>Matric / Staff ID</span>
            <b>{user.userId}</b>
          </div>
          <div className="userSummaryItem">
            <span>Registered Plate</span>
            <span className="plateMono">{user.plate}</span>
          </div>
          <div className="userSummaryItem">
            <span>User Category</span>
            <b>{user.category}</b>
          </div>
          <div className="userSummaryItem">
            <span>Violation Count</span>
            <b className={user.violations > 0 ? 'dangerText' : 'successText'}>
              {user.violations} violation{user.violations !== 1 ? 's' : ''}
            </b>
          </div>
        </div>

        <h3 className="subHeading">Activity History</h3>
        <div className="tableScrollContainer">
          <table className="customTable">
            <thead>
              <tr>
                <th>Date</th>
                <th>Detections</th>
                <th>Violations</th>
                <th>Peak Speed</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {user.historyDays.map((d) => (
                <tr key={d.date}>
                  <td><b>{d.date}</b></td>
                  <td>{d.detections} passes</td>
                  <td>
                    <span className={d.violations > 0 ? 'dangerText' : 'successText'}>
                      {d.violations}
                    </span>
                  </td>
                  <td><b>{d.maxSpeed} km/h</b></td>
                  <td>
                    <span className={`statusTag ${d.status === 'Over Speed' ? 'overSpeed' : 'withinLimit'}`}>
                      {d.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// LOGIN PAGE
// Left: the detector at work, with today's figures. Right: the sign-in form.
// --------------------------------------------------------------------------
const WATCHED = ['speeding', 'plates', 'permits', 'repeat offenders'];

// Types through the things the cameras look for. Static under reduced motion.
function TypedWord({ words }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let word = 0;
    let length = words[0].length;
    let deleting = true;
    let timer = setTimeout(step, 2600);
    function step() {
      if (deleting) {
        length -= 1;
        if (length === 0) { deleting = false; word = (word + 1) % words.length; }
      } else {
        length += 1;
        if (length === words[word].length) deleting = true;
      }
      setText(words[word].slice(0, length));
      const full = deleting && length === words[word].length;
      timer = setTimeout(step, full ? 2600 : deleting ? 45 : 85);
    }
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span className="srOnly">{words.join(', ')}</span>
      <span className="typedWord" aria-hidden="true">{text}<i className="cursor" /></span>
    </>
  );
}

function LoginPage({ onLogin, theme, onToggleTheme }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const clean = (email || 'security@utem.edu.my').trim();
    if (!clean || !/^\S+@\S+\.\S+$/.test(clean)) {
      setError('Please enter a valid campus email address.');
      return;
    }
    setError('');
    onLogin(clean);
  };

  return (
    <div className="splitAuthScreen">
      <div className="splitShowcaseSide">
        <AsciiField
          scene={loginCar}
          size={7}
          fps={10}
          className="loginAscii"
          label="A car rendered in text characters, outlined by the vehicle detector"
        />

        <div className="splitBrandRow">
          <b className="wordmark lg">CAMPU<span>SPEED</span><i aria-hidden="true" /></b>
          <div className="loginStatus">
            <span className="deckPillTag"><span className="deckChipDot dotGreen" /> CAM-01 Active</span>
            <span className="deckPillTag"><span className="deckChipDot dotAmber" /> AWS IoT Core</span>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>

        <p className="loginHeadline">
          Campus roads,<br />watched for<br /><TypedWord words={WATCHED} />
        </p>

        <div className="loginFigures">
          <div className="loginCell telemetryCell">
            <span className="loginCellLabel">Speed Telemetry</span>
            <div className="loginPeaks">
              <div className="loginPeak">
                <span className="pillarLabel">AM Peak</span>
                <b>1,142</b>
                <div className="peakBar" aria-hidden="true">
                  <i className="pass" style={{ width: '54%' }} /><i className="warning" style={{ width: '20%' }} /><i className="over" style={{ width: '15%' }} />
                </div>
              </div>
              <div className="loginPeak">
                <span className="pillarLabel">PM Peak</span>
                <b>1,284</b>
                <div className="peakBar" aria-hidden="true">
                  <i className="pass" style={{ width: '60%' }} /><i className="warning" style={{ width: '22%' }} /><i className="over" style={{ width: '18%' }} />
                </div>
              </div>
            </div>
            <div className="deckCardPillsRow">
              <span className="deckChip"><span className="deckChipDot dotGreen" /> Pass</span>
              <span className="deckChip"><span className="deckChipDot dotAmber" /> Warning</span>
              <span className="deckChip"><span className="deckChipDot dotCoral" /> Over Limit</span>
            </div>
          </div>
          <LoginFigure label="Audited Today" value="1,284" change="13.6%" note="from last month" />
          <LoginFigure label="Compliance Rate" value="93.3%" change="5.4%" note="vs last week" />
          <LoginFigure label="Edge Latency" value="0.02s" change="6.2%" note="30 FPS · Sony IMX219" />
          <LoginFigure label="New Passes" value="218" change="8.2%" note="Campus Permits" />
        </div>
      </div>

      <div className="splitAuthPanel">
        <div className="splitAuthBox">
          <h1 className="splitAuthTitle">Sign in to CAMPUSPEED</h1>

          <form onSubmit={submit}>
            {error && (
              <div className="authError" role="alert">
                <AlertTriangle size={15} />
                <span>{error}</span>
              </div>
            )}

            <div className="splitInputGroup">
              <div className="splitField">
                <label className="splitLabel" htmlFor="auth-email">Email</label>
                <input
                  id="auth-email"
                  type="email"
                  className="splitInput"
                  placeholder="security@utem.edu.my"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                />
              </div>

              <div className="splitField">
                <label className="splitLabel" htmlFor="auth-password">Password</label>
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  className="splitInput"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="splitPasswordToggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="splitOptionsRow">
              <label className="splitRememberMe">
                <input type="checkbox" defaultChecked />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                className="splitForgotLink"
                onClick={() => alert('Please contact UTeM Security Helpdesk: security@utem.edu.my / ext 4882.')}
              >
                Forgot Password?
              </button>
            </div>

            <button type="submit" className="splitSubmitBtn">
              <span>Sign in</span>
              <span className="btnSquare"><ArrowUpRight size={14} strokeWidth={2.2} /></span>
            </button>
          </form>

          {/* Trust Footer */}
          <div className="splitTrustBadge">
            <ShieldCheck size={15} strokeWidth={1.6} />
            <span>Amazon Cognito &amp; AWS IoT Core Encrypted</span>
            <div className="authLogos">
              <img src={awsBrandSvg} alt="AWS" title="Amazon Web Services IoT Architecture" className="authAws" />
              <img src={raspberryPiSvg} alt="Raspberry Pi" title="Raspberry Pi 4 Edge Gateway" className="authRpi" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// REUSABLE MICRO-COMPONENTS
// --------------------------------------------------------------------------
function LoginFigure({ label, value, change, note }) {
  return (
    <div className="loginCell">
      <span className="loginCellLabel">{label}</span>
      <b className="loginCellValue">{value}</b>
      <span className="loginCellNote"><b><ArrowUpRight size={13} strokeWidth={2} />{change}</b> {note}</span>
    </div>
  );
}

const CHART_TOOLTIP = {
  backgroundColor: 'var(--ink-3)',
  borderRadius: '2px',
  border: '1px solid var(--line-strong)',
  color: 'var(--paper)',
  fontSize: '13px',
};

// Chart fills made of characters, so charts share the ASCII texture.
function GlyphPattern({ id, glyph, color, opacity = 0.85 }) {
  return (
    <pattern id={id} width="6" height="9" patternUnits="userSpaceOnUse">
      <text x="0" y="8" fill={color} fillOpacity={opacity} fontSize="9" fontFamily="DM Mono, monospace">{glyph}</text>
    </pattern>
  );
}

function KpiCard({ icon: Icon, label, value, unit, sub, color = 'var(--mint)' }) {
  return (
    <div className="kpiCard">
      <div className="kpiCardHeader">
        <span className="kpiCardLabel">{label}</span>
        {Icon && (
          <div className="kpiGlassIconChip" style={{ color }}>
            <Icon size={20} strokeWidth={1.75} />
          </div>
        )}
      </div>
      <div className="kpiCardContent">
        <div className="kpiCardValue">
          {value}
          {unit && <small className="kpiCardUnit">{unit}</small>}
        </div>
        {sub && <p className="kpiCardSub">{sub}</p>}
      </div>
    </div>
  );
}

function PanelHeader({ title, subtitle, actionLabel, onAction }) {
  return (
    <div className="panelHeader">
      <div className="panelTitleWrap">
        <h2>{title}</h2>
        {subtitle && <span className="panelSubtitle">{subtitle}</span>}
      </div>
      {actionLabel && (
        <button className="headerActionBtn" onClick={onAction}>
          {actionLabel} <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}

function StatusItem({ label, val, good }) {
  return (
    <div className="statusItem">
      <span className="statusItemLabel">{label}</span>
      <b className={`statusItemVal ${good ? 'successText' : ''}`}>{val}</b>
    </div>
  );
}

function InfoRow({ label, val, highlight }) {
  return (
    <div className="infoRow">
      <span>{label}</span>
      <b className={highlight ? 'dangerText' : ''}>{val}</b>
    </div>
  );
}

function ToggleItem({ label, desc, defaultChecked = false }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <div className="toggleItem">
      <div className="toggleMeta">
        <b>{label}</b>
        <span>{desc}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        className={`switchTrack ${on ? 'checked' : ''}`}
        onClick={() => setOn(!on)}
      >
        <span className="switchThumb" />
      </button>
    </div>
  );
}

function CustomSelect({ value, onChange, options, icon: Icon = Filter }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value) || { label: value, value };

  return (
    <div className="customDropdownWrap" ref={containerRef}>
      <button
        type="button"
        className={`customDropdownTrigger ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        {Icon && <Icon size={14} className="dropdownIcon" />}
        <span className="dropdownLabel">{selectedOption.label}</span>
        <ChevronDown size={14} className={`dropdownChevron ${isOpen ? 'rotated' : ''}`} />
      </button>

      {isOpen && (
        <div className="customDropdownMenu">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                className={`customDropdownItem ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
              >
                <span>{opt.label}</span>
                {isSelected && <Check size={14} className="dropdownCheck" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;
