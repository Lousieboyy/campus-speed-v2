import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, BarChart3, Bell,
  Calendar, Camera, Car, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleDollarSign,
  Clock, Cloud, Database, Eye, EyeOff, Filter, Gauge, Image as ImageIcon, Info, LayoutDashboard, Lock,
  LogIn, LogOut, Mail, Menu, MoreVertical, Pause, Play, Search, Server, Settings, ShieldAlert,
  ShieldCheck, Smartphone, Sparkles, UserCheck, Users, Wifi, X, Zap
} from 'lucide-react';
import {
  CarGlassIcon,
  TriangleAlertGlassIcon,
  CircleAlertGlassIcon,
  ShieldAlertGlassIcon,
  UsersGlassIcon,
  CircleUserGlassIcon,
  CircleCheckGlassIcon,
  BadgeCheckGlassIcon,
  CloudGlassIcon,
  LayoutDashboardGlassIcon,
  CameraGlassIcon,
  ChartColumnGlassIcon,
  DollarSignGlassIcon,
  ActivityGlassIcon,
  SettingsGlassIcon,
  BellGlassIcon,
  SearchGlassIcon,
  GaugeGlassIcon,
  ServerGlassIcon,
  DatabaseGlassIcon,
  ZapGlassIcon,
  ClockGlassIcon,
  LockGlassIcon,
  MailGlassIcon,
  CheckGlassIcon
} from '@thesvg/ui-react';

import awsIotCoreSvg from './assets/aws/aws-iot-core.svg';
import awsLambdaSvg from './assets/aws/aws-lambda.svg';
import awsDynamoDbSvg from './assets/aws/aws-dynamodb.svg';
import awsS3Svg from './assets/aws/aws-s3.svg';
import awsApiGatewaySvg from './assets/aws/aws-api-gateway.svg';
import awsCognitoSvg from './assets/aws/aws-cognito.svg';
import awsCloudFrontSvg from './assets/aws/aws-cloudfront.svg';
import awsCloudWatchSvg from './assets/aws/aws-cloudwatch.svg';
import awsBrandSvg from './assets/aws/aws-brand.svg';
import awsBrandDarkSvg from './assets/aws/aws-brand-dark.svg';
import raspberryPiSvg from './assets/aws/raspberry-pi.svg';
import './split-auth.css';

function AwsLogo({ width = 38, height = 23, className = '' }) {
  return (
    <svg viewBox="0 0 79 48" width={width} height={height} fill="none" className={className} aria-label="AWS">
      <path d="M21.5 25.2c-2.8 2.2-6.8 3.4-10.4 3.4-5.1 0-9.3-2.2-9.3-8 0-4.5 2.9-7.8 7.4-9.6 4-1.6 9.6-1.9 13.8-2.4V7.7c0-2.1-.2-4.6-2.3-5.9-1.9-1.1-4.6-1.1-6.7-.4-1.8.6-3.6 1.8-4.7 3.3-.6.8-1.3.9-2.1.4L3.8 2.5C3.1 1.9 3.3 1.1 4 0.4c2.2-2.1 5.4-3.5 9.1-4.1 3.7-.6 8.5-.1 11.6 2.5 3.9 3.3 4.2 7.8 4.2 12.8v11.8c0 1.8.3 3.5 1.1 5.1.6 1.1.3 1.9-.6 2.5l-3.8 2.6c-.7.5-1.5.4-2.1-.4-1.1-1.6-1.8-4-2.3-6.3v-.1h.3zm-1.5-10.7c-3.6.4-8.7.8-11.9 2.4-2.5 1.2-3.6 3.1-3.6 5.5 0 3.2 2.3 4.9 5.4 4.9 2.8 0 5.5-1.1 7.6-3 1.8-1.6 2.5-3.7 2.5-6v-3.8z" fill="#FFFFFF" />
      <path d="M46.7 3.6l-5.8 22.8c-.3 1.3-.9 1.9-2 1.9h-4.3c-1.1 0-1.7-.6-2-1.9L27.2 3.6c-.3-1.3.3-2.1 1.6-2.1h4.6c1.1 0 1.8.7 2 1.9l3.5 16.2 3.8-16.2c.2-1.2 1-1.9 2-1.9h3.7c1.1 0 1.8.7 2 1.9l3.8 16.2 3.5-16.2c.2-1.2 1-1.9 2-1.9h4.5c1.3 0 1.9.8 1.6 2.1l-5.4 22.8c-.3 1.3-.9 1.9-2 1.9h-4.3c-1.1 0-1.7-.6-2-1.9l-5.8-22.8z" fill="#FFFFFF" />
      <path d="M78.6 21.6c-.5 1.2-1.4 2.2-2.6 3-2.3 1.6-5.4 2.4-8.6 2.4-4.8 0-9.2-1.8-11.7-4.4-.7-.8-.6-1.8.2-2.5l3.2-2.4c.8-.6 1.7-.5 2.5.2 1.6 1.5 3.8 2.6 6.1 2.6 2.3 0 4.2-.9 4.2-2.4 0-1.2-.8-1.9-2.7-2.6l-5.2-1.8c-4.4-1.5-6.5-3.8-6.5-7.5 0-4.7 4.1-8.5 10.5-8.5 3.4 0 6.6 1 8.9 2.7.8.6.9 1.6.3 2.4l-2.8 2.6c-.7.7-1.6.6-2.4-.1-1.3-1.1-3-1.7-4.5-1.7-2.1 0-3.6.8-3.6 2 0 1 .8 1.6 2.8 2.3l5.1 1.7c4.6 1.6 6.8 3.9 6.8 7.8.1 1.3-.3 2.7-.9 3.9z" fill="#FFFFFF" />
      <path d="M4.6 36.4c10.3 5.8 22.9 8.9 36.5 8.9 18.2 0 35.1-5.8 48.9-15.7 1.5-1.1 2.5.5 1.2 1.8-14.8 14.5-33.7 21.6-53.4 21.6-14.6 0-28.8-4-40.1-11.3-1.6-1.1-1-2.7.9-2.9v-.2z" fill="#FF9900" />
      <path d="M89.1 26.4c-1.8-2.3-11.9-1.1-16.6-.6-1.4.2-1.6-1-.4-1.9 8-5.7 21.2-4 22.7-2.2 1.5 1.9-3.9 20-11.5 26.3-1.2 1.1-2.3.5-1.8-.9 1.7-4.4 5.8-13.8 7.6-20.7z" fill="#FF9900" />
    </svg>
  );
}
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart,
  Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts';

const NAV_GROUPS = [
  {
    title: 'Platform',
    items: [
      ['Overview', LayoutDashboardGlassIcon],
      ['Live Monitoring', CameraGlassIcon],
      ['Violations', TriangleAlertGlassIcon],
      ['Vehicle Records', CarGlassIcon],
      ['Analytics', ChartColumnGlassIcon],
    ]
  },
  {
    title: 'System',
    items: [
      ['Cost Summary', DollarSignGlassIcon],
      ['System Health', ActivityGlassIcon],
      ['Settings', SettingsGlassIcon],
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
  { name: 'Camera / CAM-01', status: 'Online · 30 FPS', icon: Camera, color: '#10b981' },
  { name: 'Raspberry Pi 4', status: 'Edge Operational', svg: raspberryPiSvg },
  { name: 'Network / WiFi', status: '5.2 GHz · Connected', icon: Wifi, color: '#0284c7' },
  { name: 'AWS IoT Core', status: 'MQTT Bridge Active', svg: awsIotCoreSvg },
  { name: 'AWS Lambda', status: 'Event Handler Healthy', svg: awsLambdaSvg },
  { name: 'Amazon DynamoDB', status: 'Low Latency Read/Write', svg: awsDynamoDbSvg },
  { name: 'Amazon S3 Evidence', status: 'Selective Storage Bucket', svg: awsS3Svg },
  { name: 'API Gateway', status: 'REST Endpoint Online', svg: awsApiGatewaySvg },
  { name: 'Amazon Cognito', status: 'JWT Auth Ready', svg: awsCognitoSvg },
  { name: 'CloudFront + S3', status: 'CDN Edge Cached', svg: awsCloudFrontSvg },
  { name: 'Amazon CloudWatch', status: 'Active Metrics Stream', svg: awsCloudWatchSvg },
];

function App() {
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
    return <LoginPage onLogin={handleLogin} />;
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
              <path d="M12 7V12L15.5 14" stroke="#10b981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M18 3C18 3 21 4 21 7C21 10 18 11 18 11" stroke="#ccff00" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
            </svg>
          </div>
          {(!sidebarCollapsed || sidebarOpen) && (
            <div className="brandText">
              <b>CAMPUSPEED</b>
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
            <SearchGlassIcon size={16} strokeWidth={1.75} className="topSearchIcon" />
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
              <ZapGlassIcon size={14} strokeWidth={1.75} />
              <span>93.3% Saved</span>
            </div>
            <div className="topStatusPill live" title="CAM-01 Edge camera operational">
              <span className="livePillDot" />
              <span>CAM-01 Online</span>
            </div>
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
// 1. OVERVIEW PAGE (Warm Editorial & Telemetry Standard)
// --------------------------------------------------------------------------
function Overview({ setPage, setSelected }) {
  return (
    <div className="overviewView">
      {/* Editorial Hero Banner (Inspired by Reference Design) */}
      <div className="filkoHeroBanner">
        {/* Ambient Telemetry Sensor Arcs */}
        <svg className="filkoAmbientLines" viewBox="0 0 1200 240" fill="none" preserveAspectRatio="none">
          <path d="M-80 180 C240 20 600 260 920 40 C1080 -70 1180 80 1280 60" stroke="#10b981" strokeWidth="2" strokeOpacity="0.16" />
          <path d="M60 240 C320 80 680 200 960 -30" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.10" />
          <path d="M400 260 C700 80 950 160 1160 -10" stroke="#94a3b8" strokeWidth="1.2" strokeOpacity="0.15" />
        </svg>

        <div className="filkoHeroContent">
          <span className="filkoHeroEyebrow">UTeM Smart Road Monitoring · CAM-01 Active</span>
          <h2 className="filkoHeroTitle">
            You've monitored <b>1,284 vehicles</b> today with <b>93.3% compliance</b>
          </h2>
          <div className="filkoHeroActions">
            <button className="filkoHeroBtn natureHeroActionBtn" onClick={() => setPage('Live Monitoring')}>
              <span>View Live Feed</span>
              <span className="heroBtnArrowCircle">
                <ArrowUpRight size={15} strokeWidth={2.8} />
              </span>
            </button>
            <button className="filkoHeroSecondaryBtn" onClick={() => setPage('Vehicle Records')}>
              User Registry
            </button>
          </div>
        </div>

        <div className="filkoHeroCards">
          {/* Card 01: Light Card with Custom Optical Car & Radar SVG */}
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
              <svg viewBox="0 0 140 100" fill="none" className="cardArtSvg">
                {/* Laser Road Sensor Grid */}
                <rect x="15" y="10" width="110" height="80" rx="8" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
                <path d="M15 35 H125 M15 55 H125 M15 75 H125" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M70 10 V90" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
                {/* Vehicle Body */}
                <g className="artVehicleGroup">
                  <rect x="44" y="24" width="6" height="12" rx="2" fill="#0f172a" />
                  <rect x="90" y="24" width="6" height="12" rx="2" fill="#0f172a" />
                  <rect x="44" y="64" width="6" height="12" rx="2" fill="#0f172a" />
                  <rect x="90" y="64" width="6" height="12" rx="2" fill="#0f172a" />
                  <rect x="48" y="20" width="44" height="60" rx="10" fill="#0f172a" />
                  <path d="M52 35 C52 31 56 28 60 28 H80 C84 28 88 31 88 35 V42 H52 V35 Z" fill="#38bdf8" fillOpacity="0.85" />
                  <rect x="54" y="44" width="32" height="22" rx="4" fill="#27272a" />
                  <path d="M54 70 H86 V74 C86 76 84 78 82 78 H58 C56 78 54 76 54 74 V70 Z" fill="#38bdf8" fillOpacity="0.7" />
                  <circle cx="53" cy="22" r="2.5" fill="#fef08a" />
                  <circle cx="87" cy="22" r="2.5" fill="#fef08a" />
                </g>
                {/* Targeting Reticle & Scan */}
                <g className="artTargetReticle">
                  <path d="M38 22 H46 M38 22 V30" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
                  <path d="M102 22 H94 M102 22 V30" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
                  <path d="M38 78 H46 M38 78 V70" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
                  <path d="M102 78 H94 M102 78 V70" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
                  <line x1="38" y1="50" x2="102" y2="50" stroke="#ef4444" strokeWidth="1.5" strokeOpacity="0.85" className="artLaserScan" />
                </g>
              </svg>
            </div>
            <div className="fCardFooter">
              <span className="fCardTag">42 km/h (+7)</span>
            </div>
          </button>

          {/* Card 02: Vibrant Yellow Card with 3D Wireframe Globe SVG */}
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
              <svg viewBox="0 0 140 100" fill="none" className="cardArtSvg">
                {/* Optical Speed Zone Radar with crisp emerald telemetry */}
                <g className="artGlobeGroup">
                  <circle cx="70" cy="52" r="38" stroke="#10b981" strokeWidth="1.6" strokeOpacity="0.85" />
                  <ellipse cx="70" cy="52" rx="38" ry="14" stroke="#475569" strokeWidth="1.2" strokeOpacity="0.7" />
                  <ellipse cx="70" cy="52" rx="14" ry="38" stroke="#475569" strokeWidth="1.2" strokeOpacity="0.7" />
                  <ellipse cx="70" cy="52" rx="26" ry="38" stroke="#64748b" strokeWidth="1" strokeOpacity="0.5" />
                  <line x1="37" y1="34" x2="103" y2="34" stroke="#475569" strokeWidth="1" strokeOpacity="0.8" />
                  <line x1="37" y1="70" x2="103" y2="70" stroke="#475569" strokeWidth="1" strokeOpacity="0.8" />
                  {/* Center Limit Badge */}
                  <rect x="52" y="38" width="36" height="26" rx="6" fill="#10b981" />
                  <text x="70" y="56" fill="#0f172a" fontSize="14" fontWeight="900" textAnchor="middle" fontFamily="system-ui">35</text>
                </g>
              </svg>
            </div>
            <div className="fCardFooter">
              <span className="fCardTagDark">Main Gate Radar</span>
            </div>
          </button>

          {/* Card 03: Vibrant Purple Card with Architectural Tower & Cloud Mesh SVG */}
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
              <svg viewBox="0 0 140 100" fill="none" className="cardArtSvg">
                {/* Architectural Edge Telemetry Tower with crisp emerald & slate */}
                <g className="artTowerGroup">
                  <path d="M52 24 C52 18 58 14 64 14 C68 10 74 10 78 14 C84 12 90 16 90 22 C94 22 98 26 98 30 C98 34 94 38 90 38 H52 C46 38 42 34 42 29 C42 24 47 22 52 24 Z" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" strokeWidth="1.2" />
                  <circle cx="70" cy="24" r="3" fill="#10b981" />
                  <path d="M48 16 C38 24 38 34 48 42" stroke="#10b981" strokeWidth="1" strokeDasharray="2 2" strokeOpacity="0.8" />
                  <path d="M92 16 C102 24 102 34 92 42" stroke="#10b981" strokeWidth="1" strokeDasharray="2 2" strokeOpacity="0.8" />
                  <line x1="70" y1="38" x2="70" y2="48" stroke="#64748b" strokeWidth="2" />
                  <rect x="60" y="48" width="20" height="20" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
                  <circle cx="70" cy="58" r="6" fill="#059669" />
                  <line x1="70" y1="54" x2="70" y2="58" stroke="#ffffff" strokeWidth="1.5" />
                  <line x1="70" y1="58" x2="73" y2="58" stroke="#ffffff" strokeWidth="1.5" />
                  <path d="M56 68 L52 94 H88 L84 68 Z" fill="rgba(15, 23, 42, 0.04)" stroke="#64748b" strokeWidth="1.2" />
                  <line x1="56" y1="78" x2="84" y2="78" stroke="#cbd5e1" strokeWidth="1" strokeOpacity="0.8" />
                  <line x1="54" y1="86" x2="86" y2="86" stroke="#cbd5e1" strokeWidth="1" strokeOpacity="0.8" />
                </g>
              </svg>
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
          icon={CarGlassIcon}
          label="Total Vehicles"
          value="1,284"
          sub="+8.2% vs yesterday"
          color="#10b981"
        />
        <KpiCard
          icon={TriangleAlertGlassIcon}
          label="Speeding Violations"
          value="86"
          sub="6.7% violation rate"
          color="#ef4444"
        />
        <KpiCard
          icon={UsersGlassIcon}
          label="Monitored Users"
          value="142"
          sub="93.3% compliance rate"
          color="#0284c7"
        />
        <KpiCard
          icon={CloudGlassIcon}
          label="Cloud Events Stored"
          value="86"
          sub="93.3% bandwidth saved"
          color="#10b981"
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
                <AreaChart data={trafficTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="vehiclesArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.01} />
                    </linearGradient>
                    <linearGradient id="violationsArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderRadius: '10px',
                      border: '1px solid #1e293b',
                      color: '#ffffff',
                      boxShadow: '0 8px 20px -2px rgba(15, 23, 42, 0.25)',
                    }}
                  />
                  <Area type="monotone" dataKey="vehicles" name="Vehicles" stroke="#10b981" fill="url(#vehiclesArea)" strokeWidth={2.4} />
                  <Area type="monotone" dataKey="violations" name="Violations" stroke="#ef4444" fill="url(#violationsArea)" strokeWidth={2} />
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
          {/* Ambient Video Scanlines and Optical Lens Effect */}
          <div className="opticalLensScanline" />

          {/* Perspective Road Geometry SVG */}
          <svg className="radarRoadSvg" viewBox="0 0 600 340" fill="none" preserveAspectRatio="none">
            <defs>
              <linearGradient id="liveRoadGrad" x1="0" y1="0" x2="0" y2="340" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#090d16" />
                <stop offset="100%" stopColor="#040711" />
              </linearGradient>
              <linearGradient id="liveLaserSweep" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#10b981" stopOpacity="0" />
                <stop offset="50%" stopColor="#10b981" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="liveCarChassis" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#1e293b" />
                <stop offset="50%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            {/* Asphalt Road Canvas */}
            <rect width="600" height="340" fill="url(#liveRoadGrad)" />

            {/* Laser Speed Detection Grid Lines */}
            <g stroke="#1e293b" strokeWidth="1" strokeOpacity="0.6">
              <line x1="0" y1="60" x2="600" y2="60" />
              <line x1="0" y1="120" x2="600" y2="120" />
              <line x1="0" y1="180" x2="600" y2="180" />
              <line x1="0" y1="240" x2="600" y2="240" />
              <line x1="0" y1="300" x2="600" y2="300" />
            </g>

            {/* Road Curbs & Lane Markings */}
            <line x1="40" y1="0" x2="40" y2="340" stroke="#334155" strokeWidth="2.5" />
            <line x1="560" y1="0" x2="560" y2="340" stroke="#334155" strokeWidth="2.5" />
            {/* Center Dashed White Markings */}
            <line x1="300" y1="0" x2="300" y2="340" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="24 18" strokeOpacity="0.75" />
            {/* Inbound / Outbound Direction Arrows */}
            <path d="M170 50 L170 80 M165 72 L170 80 L175 72" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
            <path d="M430 80 L430 50 M425 58 L430 50 L435 58" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

            {/* Optical Laser Speed Baseline Trigger Line */}
            <line x1="40" y1="205" x2="560" y2="205" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="6 4" strokeOpacity="0.9" />
            <text x="50" y="198" fill="#ef4444" fontSize="9" fontWeight="800" fontFamily="monospace" letterSpacing="0.08em">TRIGGER LINE · 35 KM/H BASELINE</text>

            {/* ================================================================
                Detected Target Vehicle (Realistic Modern Top-Down Telemetry Model)
                ================================================================ */}
            <g transform="translate(254, 120)">
              {/* Ground Shadow */}
              <rect x="-4" y="6" width="96" height="152" rx="20" fill="#000000" fillOpacity="0.6" />

              {/* Tires */}
              <rect x="-8" y="22" width="10" height="28" rx="4" fill="#090d16" stroke="#1e293b" />
              <rect x="86" y="22" width="10" height="28" rx="4" fill="#090d16" stroke="#1e293b" />
              <rect x="-8" y="106" width="10" height="28" rx="4" fill="#090d16" stroke="#1e293b" />
              <rect x="86" y="106" width="10" height="28" rx="4" fill="#090d16" stroke="#1e293b" />

              {/* Main Vehicle Chassis */}
              <rect x="0" y="10" width="88" height="142" rx="16" fill="url(#liveCarChassis)" stroke="#475569" strokeWidth="1.5" />

              {/* Front Windshield */}
              <path d="M10 42 C10 32 18 24 44 24 C70 24 78 32 78 42 L74 58 H14 L10 42 Z" fill="#0284c7" fillOpacity="0.75" stroke="#38bdf8" strokeWidth="1" />
              {/* Roof */}
              <rect x="14" y="58" width="60" height="48" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="1" />
              {/* Rear Windshield */}
              <path d="M14 106 H74 L78 122 C78 126 72 130 44 130 C16 130 10 126 10 122 L14 106 Z" fill="#0284c7" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="0.8" />

              {/* Headlights (Warm Bright Beam) */}
              <circle cx="16" cy="16" r="4.5" fill="#fef08a" />
              <circle cx="72" cy="16" r="4.5" fill="#fef08a" />
              {/* Tail Lights (Red Brake Beams) */}
              <rect x="12" y="146" width="14" height="4" rx="2" fill="#ef4444" />
              <rect x="62" y="146" width="14" height="4" rx="2" fill="#ef4444" />

              {/* Centroid Tracking Crosshair Point */}
              <circle cx="44" cy="80" r="5" fill="#10b981" fillOpacity="0.4" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="44" cy="80" r="1.8" fill="#ffffff" />
            </g>

            {/* ================================================================
                AI Edge Computer Vision Bounding Box & OCR Reticles
                ================================================================ */}
            <g transform="translate(230, 95)">
              {/* Primary Bounding Box */}
              <rect x="0" y="0" width="138" height="195" rx="4" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeOpacity="0.8" />

              {/* Optical Corner Brackets [ ] */}
              <g stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round">
                <path d="M0 16 V0 H16" />
                <path d="M122 0 H138 V16" />
                <path d="M0 179 V195 H16" />
                <path d="M122 195 H138 V179" />
              </g>

              {/* AI Classification Pill */}
              <rect x="0" y="-18" width="112" height="18" rx="4" fill="#0284c7" />
              <text x="8" y="-5" fill="#ffffff" fontSize="9.5" fontWeight="800" fontFamily="system-ui" letterSpacing="0.04em">
                Car · 96.4% YOLOv8n
              </text>

              {/* EasyOCR Plate Scanning Region */}
              <g transform="translate(18, 198)">
                <rect x="0" y="0" width="102" height="22" rx="4" fill="#090d16" stroke="#f59e0b" strokeWidth="1.2" />
                {/* Laser OCR Scan Beam Sweep */}
                <line x1="6" y1="11" x2="96" y2="11" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 2" />
                <text x="51" y="15" fill="#fbbf24" fontSize="10.5" fontWeight="900" textAnchor="middle" fontFamily="monospace" letterSpacing="0.1em">
                  MDE 4582
                </text>
              </g>
            </g>
          </svg>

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
              <svg viewBox="0 0 220 90" fill="none" className="vCitationSvg">
                <defs>
                  <linearGradient id="vCitationRoad" x1="0" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#0b1120" />
                    <stop offset="100%" stopColor="#020617" />
                  </linearGradient>
                  <linearGradient id="vCitationCar" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#dc2626" />
                    <stop offset="100%" stopColor="#991b1b" />
                  </linearGradient>
                </defs>
                {/* Modern Dark Perspective Road */}
                <rect x="0" y="0" width="220" height="90" rx="10" fill="url(#vCitationRoad)" stroke="#1e293b" strokeWidth="1.2" />
                {/* Road Lane Lines */}
                <line x1="12" y1="18" x2="208" y2="18" stroke="#334155" strokeWidth="1" strokeDasharray="6 6" strokeOpacity="0.4" />
                <line x1="12" y1="45" x2="208" y2="45" stroke="#475569" strokeWidth="1.5" strokeDasharray="10 8" strokeOpacity="0.8" />
                <line x1="12" y1="72" x2="208" y2="72" stroke="#334155" strokeWidth="1" strokeDasharray="6 6" strokeOpacity="0.4" />
                {/* Laser Speed Baseline Trigger Line */}
                <line x1="96" y1="6" x2="96" y2="84" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="4 2" strokeOpacity="0.9" />

                {/* Detected Vehicle Chassis Model */}
                <g transform="translate(68, 26)">
                  {/* Vehicle Shadow */}
                  <rect x="2" y="2" width="76" height="34" rx="8" fill="#000" fillOpacity="0.45" />
                  {/* Vehicle Body */}
                  <rect x="0" y="0" width="76" height="34" rx="7" fill="url(#vCitationCar)" stroke="#f87171" strokeWidth="1.2" />
                  {/* Windshield */}
                  <rect x="18" y="4" width="40" height="26" rx="4" fill="#0f172a" fillOpacity="0.9" stroke="#fca5a5" strokeWidth="0.8" />
                  {/* Roof Top */}
                  <rect x="28" y="7" width="20" height="20" rx="3" fill="#991b1b" />
                  {/* Headlights */}
                  <circle cx="74" cy="7" r="3" fill="#fef08a" />
                  <circle cx="74" cy="27" r="3" fill="#fef08a" />
                  {/* Tail Lights */}
                  <circle cx="4" cy="7" r="2.5" fill="#fca5a5" />
                  <circle cx="4" cy="27" r="2.5" fill="#fca5a5" />
                </g>

                {/* AI Detection Reticle Corners [ ] */}
                <g stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M56 16 H66 M56 16 V26" />
                  <path d="M158 16 H148 M158 16 V26" />
                  <path d="M56 74 H66 M56 74 V64" />
                  <path d="M158 74 H148 M158 74 V64" />
                </g>

                {/* AI Detection Classification Tag */}
                <rect x="66" y="8" width="62" height="13" rx="3" fill="#0284c7" />
                <text x="97" y="17.5" fill="#ffffff" fontSize="8" fontWeight="800" textAnchor="middle" fontFamily="monospace">VEHICLE · 97%</text>

                {/* License Tag */}
                <rect x="122" y="68" width="38" height="14" rx="3" fill="#0f172a" stroke="#f59e0b" strokeWidth="0.9" />
                <text x="141" y="78" fill="#fcd34d" fontSize="7.5" fontWeight="900" textAnchor="middle" fontFamily="monospace">WXY 8812</text>
              </svg>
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
                  <CarGlassIcon size={18} strokeWidth={1.75} style={{ color: '#10b981' }} />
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
            <CircleUserGlassIcon size={24} color="#0284c7" />
          </div>
          <div>
            <b>{totalUsers}</b>
            <span>Monitored Users</span>
          </div>
        </div>
        <div className="uvDivider" />
        <div className="uvStat">
          <div className="uvGlassIconChip uvChipRed">
            <ShieldAlertGlassIcon size={24} color="#ef4444" />
          </div>
          <div>
            <b>{usersWithViolations} <small>({((usersWithViolations / totalUsers) * 100).toFixed(1)}%)</small></b>
            <span>Violators</span>
          </div>
        </div>
        <div className="uvDivider" />
        <div className="uvStat">
          <div className="uvGlassIconChip uvChipGreen">
            <CircleCheckGlassIcon size={24} color="#10b981" />
          </div>
          <div>
            <b>{compliantUsers} <small>({((compliantUsers / totalUsers) * 100).toFixed(1)}%)</small></b>
            <span>Compliant</span>
          </div>
        </div>
        <div className="uvDivider" />
        <div className="uvStat">
          <div className="uvGlassIconChip uvChipAmber">
            <TriangleAlertGlassIcon size={24} color="#f59e0b" />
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
              <rect x="0" y="0" width="280" height="110" rx="8" fill="#0f172a" />
              {/* Decal Background */}
              <rect x="15" y="12" width="250" height="86" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
              {/* Header Bar */}
              <rect x="15" y="12" width="250" height="24" rx="6" fill="#0f172a" />
              <text x="24" y="27" fill="#ffffff" fontSize="8.5" fontWeight="800" letterSpacing="0.03em">UNIVERSITI TEKNIKAL MALAYSIA MELAKA</text>
              {/* Decal Pass Content */}
              <text x="30" y="55" fill="#ccff00" fontSize="13" fontWeight="800">KENDERAAN PELAJAR 2024</text>
              <text x="30" y="70" fill="#94a3b8" fontSize="9">NO. SIRI: UTM-24-04918</text>
              <text x="30" y="85" fill="#f8fafc" fontSize="11" fontWeight="700" fontFamily="monospace">MDE 4582</text>

              {/* RFID Antenna Coil Graphic */}
              <circle cx="230" cy="55" r="18" fill="none" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 2" />
              <circle cx="230" cy="55" r="12" fill="none" stroke="#10b981" strokeWidth="1.2" />
              <circle cx="230" cy="55" r="4" fill="#ccff00" />
              <text x="230" y="86" fill="#ccff00" fontSize="8" fontWeight="700" textAnchor="middle">VERIFIED</text>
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
          icon={ActivityGlassIcon}
          label="Edge Events Processed"
          value="1,284"
          sub="100% on-device inference"
          color="#10b981"
        />
        <KpiCard
          icon={CloudGlassIcon}
          label="Cloud Events Stored"
          value="86"
          sub="6.7% selective upload ratio"
          color="#0284c7"
        />
        <KpiCard
          icon={DatabaseGlassIcon}
          label="Selective Storage"
          value="124"
          unit="MB"
          sub="vs 1.80 GB continuous stream"
          color="#8b5cf6"
        />
        <KpiCard
          icon={DollarSignGlassIcon}
          label="Est. Monthly AWS Cost"
          value="$6.20"
          sub="Saved $36.30 vs continuous"
          color="#f59e0b"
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
              <rect x="0" y="0" width="142" height="80" rx="8" fill="#0f172a" stroke="#1e293b" />
              <rect x="10" y="14" width="28" height="28" rx="6" fill="#1e293b" />
              <circle cx="24" cy="28" r="6" fill="#ccff00" />
              <text x="44" y="26" fill="#f8fafc" fontSize="11" fontWeight="700">CAM-01 Optical</text>
              <text x="44" y="38" fill="#94a3b8" fontSize="9">1080p @ 30 FPS</text>
              <rect x="10" y="52" width="122" height="18" rx="4" fill="#1e293b" />
              <text x="16" y="64" fill="#ccff00" fontSize="9" fontWeight="600">1,284 Vehicles / day</text>
            </g>

            {/* UPPER PATH: TRADITIONAL CONTINUOUS STREAM */}
            <g transform="translate(170, 20)">
              <path d="M0 70 C50 70 50 25 100 25 H480" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="6 4" />
              <polygon points="480,25 473,21 473,29" fill="#ef4444" />
              
              <rect x="210" y="10" width="150" height="24" rx="4" fill="#fef2f2" stroke="#fecaca" />
              <text x="220" y="26" fill="#b91c1c" fontSize="9" fontWeight="700">Continuous 1.80 GB / day</text>

              <g transform="translate(490, -5)">
                <rect x="0" y="0" width="230" height="60" rx="8" fill="#fef2f2" stroke="#fecaca" />
                <text x="14" y="20" fill="#991b1b" fontSize="11" fontWeight="700">AWS EC2 + S3 Full Bucket</text>
                <text x="14" y="34" fill="#b91c1c" fontSize="9">Cloud Vision Inference &amp; Streaming</text>
                <text x="14" y="48" fill="#ef4444" fontSize="12" fontWeight="800">$42.50 / month</text>
                <rect x="150" y="36" width="68" height="16" rx="4" fill="#fee2e2" />
                <text x="156" y="47" fill="#b91c1c" fontSize="8" fontWeight="700">HEAVY BILL</text>
              </g>
            </g>

            {/* LOWER PATH: CAMPUSPEED SELECTIVE EDGE */}
            <g transform="translate(170, 100)">
              <path d="M0 25 C50 25 50 65 100 65 H220" stroke="#10b981" strokeWidth="2.5" />
              <polygon points="220,65 213,61 213,69" fill="#10b981" />

              <g transform="translate(230, 35)">
                <rect x="0" y="0" width="190" height="60" rx="8" fill="#0f172a" stroke="#10b981" />
                <text x="12" y="20" fill="#ccff00" fontSize="11" fontWeight="700">Raspberry Pi 4 Edge Inference</text>
                <text x="12" y="34" fill="#f8fafc" fontSize="9">Local Speed (18ms) + OCR Plate</text>
                <rect x="12" y="40" width="166" height="15" rx="3" fill="#1e293b" />
                <text x="18" y="51" fill="#10b981" fontSize="8" fontWeight="700">Compliant Cars Discarded (0 KB)</text>
              </g>

              <path d="M420 65 H480" stroke="#10b981" strokeWidth="2.5" strokeDasharray="4 3" />
              <polygon points="480,65 473,61 473,69" fill="#10b981" />

              <rect x="425" y="46" width="50" height="16" rx="3" fill="#ecfdf5" stroke="#a7f3d0" />
              <text x="430" y="57" fill="#059669" fontSize="8" fontWeight="700">124 MB</text>

              <g transform="translate(490, 35)">
                <rect x="0" y="0" width="230" height="60" rx="8" fill="#ecfdf5" stroke="#a7f3d0" />
                <text x="14" y="20" fill="#065f46" fontSize="11" fontWeight="700">AWS IoT Core + S3 Snapshots</text>
                <text x="14" y="34" fill="#059669" fontSize="9">Only 86 Speeding Evidence Events</text>
                <text x="14" y="48" fill="#047857" fontSize="12" fontWeight="800">$6.20 / month</text>
                <rect x="140" y="36" width="78" height="16" rx="4" fill="#d1fae5" />
                <text x="145" y="47" fill="#065f46" fontSize="8" fontWeight="700">85% SAVINGS</text>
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
        <KpiCard icon={ClockGlassIcon} label="Peak Hour" value="4–5 PM" sub="15 events · Afternoon" color="#0284c7" />
        <KpiCard icon={UsersGlassIcon} label="Top Violator Group" value="Students" sub="56 total incidents" color="#ef4444" />
        <KpiCard icon={GaugeGlassIcon} label="Avg. Excess Speed" value="+12.8" unit="km/h" sub="Above 35 km/h limit" color="#f59e0b" />
        <KpiCard icon={ZapGlassIcon} label="Peak Violation" value="67" unit="km/h" sub="+32 km/h · Main Road" color="#dc2626" />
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
              <path d="M30 60 C120 60 160 30 250 30 C340 30 380 90 510 90" stroke="#cbd5e1" strokeWidth="18" strokeLinecap="round" />
              <path d="M30 60 C120 60 160 30 250 30 C340 30 380 90 510 90" stroke="#0f172a" strokeWidth="14" strokeLinecap="round" />
              <path d="M30 60 C120 60 160 30 250 30 C340 30 380 90 510 90" stroke="#f8fafc" strokeWidth="1.5" strokeDasharray="8 8" />

              {/* Zone 1: Main Gate */}
              <circle cx="100" cy="55" r="24" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="100" cy="55" r="5" fill="#10b981" />
              <rect x="55" y="85" width="90" height="28" rx="4" fill="#ffffff" stroke="#e2e8f0" />
              <text x="65" y="98" fill="#0f172a" fontSize="9" fontWeight="700">CAM-01 Gate</text>
              <text x="65" y="108" fill="#10b981" fontSize="8" fontWeight="600">35 km/h · 86% Ok</text>

              {/* Zone 2: Faculty Loop */}
              <circle cx="270" cy="35" r="20" fill="#10b981" fillOpacity="0.15" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="270" cy="35" r="5" fill="#10b981" />
              <rect x="225" y="65" width="90" height="28" rx="4" fill="#ffffff" stroke="#e2e8f0" />
              <text x="235" y="78" fill="#0f172a" fontSize="9" fontWeight="700">CAM-02 FKEKK</text>
              <text x="235" y="88" fill="#10b981" fontSize="8" fontWeight="600">30 km/h · 94% Ok</text>

              {/* Zone 3: Kolej Kediaman */}
              <circle cx="440" cy="85" r="18" fill="#10b981" fillOpacity="0.15" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="440" cy="85" r="5" fill="#10b981" />
              <rect x="395" y="15" width="90" height="28" rx="4" fill="#ffffff" stroke="#e2e8f0" />
              <text x="405" y="28" fill="#0f172a" fontSize="9" fontWeight="700">CAM-03 Hostels</text>
              <text x="405" y="38" fill="#10b981" fontSize="8" fontWeight="600">25 km/h · 98% Ok</text>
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
              {/* Speed Bell Curve */}
              <path d="M20 100 Q80 100 120 70 Q160 15 190 70 Q230 100 300 100" fill="none" stroke="#10b981" strokeWidth="2.5" />
              <path d="M20 100 Q80 100 120 70 Q160 15 190 70 Q230 100 300 100 L300 105 L20 105 Z" fill="#ecfdf5" fillOpacity="0.85" />

              {/* 35 km/h Threshold Line */}
              <line x1="190" y1="15" x2="190" y2="105" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />
              <rect x="160" y="8" width="60" height="16" rx="3" fill="#ef4444" />
              <text x="190" y="19" fill="#ffffff" fontSize="8" fontWeight="800" textAnchor="middle">LIMIT 35</text>

              {/* Safe Zone vs Violation Zone */}
              <text x="75" y="85" fill="#15803d" fontSize="9" fontWeight="700">SAFE (93.3%)</text>
              <text x="210" y="85" fill="#ef4444" fontSize="9" fontWeight="700">VIOLATION (6.7%)</text>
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
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                <XAxis dataKey="r" stroke="#71717a" fontSize={11} />
                <YAxis stroke="#71717a" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '6px',
                    border: '1px solid #e4e4e7',
                  }}
                />
                <Bar dataKey="n" name="Vehicles" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glassPanel">
          <PanelHeader title="Violations by Category" subtitle="Distribution across campus roles" />
          <div className="chartBox">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryViol} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e4e4e7" />
                <XAxis type="number" stroke="#71717a" fontSize={11} />
                <YAxis dataKey="name" type="category" width={130} stroke="#71717a" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '6px',
                    border: '1px solid #e4e4e7',
                  }}
                />
                <Bar dataKey="v" name="Violations" fill="#dc2626" radius={[0, 4, 4, 0]} />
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
        <KpiCard icon={ActivityGlassIcon} label="Pi Uptime" value="6h 42m" sub="Raspberry Pi 4 Model B" color="#10b981" />
        <KpiCard icon={ServerGlassIcon} label="CPU Load" value="38" unit="%" sub="4 Cores active" color="#0284c7" />
        <KpiCard icon={DatabaseGlassIcon} label="RAM Usage" value="54" unit="%" sub="2.1 / 4.0 GB" color="#8b5cf6" />
        <KpiCard icon={ZapGlassIcon} label="Core Temp" value="48" unit="°C" sub="Thermal normal" color="#f59e0b" />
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
            {/* Raspberry Pi Green PCB Board */}
            <rect x="20" y="15" width="840" height="150" rx="14" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
            <rect x="26" y="21" width="828" height="138" rx="10" fill="#064e3b" fillOpacity="0.35" stroke="#047857" strokeWidth="1" />

            {/* GPIO 40-Pin Header */}
            <g transform="translate(60, 30)">
              <rect x="0" y="0" width="220" height="22" rx="3" fill="#18181b" stroke="#3f3f46" />
              {Array.from({ length: 20 }).map((_, i) => (
                <circle key={i} cx={10 + i * 10.5} cy={7} r="2" fill="#facc15" />
              ))}
              {Array.from({ length: 20 }).map((_, i) => (
                <circle key={i} cx={10 + i * 10.5} cy={15} r="2" fill="#facc15" />
              ))}
              <text x="0" y="-6" fill="#94a3b8" fontSize="9" fontWeight="600">40-Pin GPIO (Radar Trigger Active)</text>
            </g>

            {/* Broadcom BCM2711 Quad Core CPU */}
            <g transform="translate(340, 45)">
              <rect x="0" y="0" width="100" height="80" rx="6" fill="#18181b" stroke="#52525b" strokeWidth="1.5" />
              <rect x="8" y="8" width="84" height="64" rx="4" fill="#27272a" />
              <text x="50" y="32" fill="#f8fafc" fontSize="10" fontWeight="800" textAnchor="middle">BROADCOM</text>
              <text x="50" y="46" fill="#ccff00" fontSize="9" fontWeight="700" textAnchor="middle">BCM2711</text>
              <text x="50" y="60" fill="#10b981" fontSize="9" fontWeight="600" textAnchor="middle">48°C · 38% Load</text>
            </g>

            {/* CSI Camera Port (Sony IMX219 Ribbon) */}
            <g transform="translate(480, 50)">
              <rect x="0" y="0" width="80" height="70" rx="4" fill="#1e293b" stroke="#10b981" />
              <line x1="10" y1="20" x2="70" y2="20" stroke="#10b981" strokeWidth="3" />
              <line x1="10" y1="30" x2="70" y2="30" stroke="#10b981" strokeWidth="3" />
              <line x1="10" y1="40" x2="70" y2="40" stroke="#10b981" strokeWidth="3" />
              <text x="40" y="58" fill="#10b981" fontSize="9" fontWeight="700" textAnchor="middle">CSI CAMERA</text>
              <text x="40" y="68" fill="#94a3b8" fontSize="8" textAnchor="middle">IMX219 30 FPS</text>
            </g>

            {/* Gigabit Ethernet & Dual USB 3.0 Ports */}
            <g transform="translate(680, 35)">
              <rect x="0" y="0" width="70" height="45" rx="4" fill="#64748b" stroke="#94a3b8" />
              <text x="35" y="24" fill="#f8fafc" fontSize="9" fontWeight="700" textAnchor="middle">GbE RJ45</text>
              <text x="35" y="36" fill="#10b981" fontSize="8" fontWeight="600" textAnchor="middle">24ms Ping</text>

              <rect x="80" y="0" width="70" height="45" rx="4" fill="#0f172a" stroke="#10b981" />
              <text x="115" y="24" fill="#ccff00" fontSize="9" fontWeight="700" textAnchor="middle">USB 3.0</text>
              <text x="115" y="36" fill="#f0fdf4" fontSize="8" textAnchor="middle">Storage Aux</text>
            </g>

            {/* MicroSD Slot */}
            <g transform="translate(60, 95)">
              <rect x="0" y="0" width="110" height="45" rx="4" fill="#18181b" stroke="#334155" />
              <text x="12" y="20" fill="#f8fafc" fontSize="9" fontWeight="700">MicroSD Storage</text>
              <text x="12" y="34" fill="#10b981" fontSize="9">14.2 GB / 32 GB Free</text>
            </g>

            {/* Status LEDs */}
            <g transform="translate(200, 110)">
              <circle cx="10" cy="10" r="4" fill="#ef4444" />
              <text x="20" y="13" fill="#94a3b8" fontSize="9">PWR (3.3V)</text>
              <circle cx="90" cy="10" r="4" fill="#10b981" />
              <text x="100" y="13" fill="#94a3b8" fontSize="9">ACT (IO OK)</text>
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
            {/* Ground Road Surface */}
            <line x1="40" y1="130" x2="840" y2="130" stroke="#334155" strokeWidth="4" />
            <line x1="40" y1="130" x2="840" y2="130" stroke="#f8fafc" strokeWidth="2" strokeDasharray="16 16" />

            {/* Camera Mounting Pole */}
            <line x1="120" y1="130" x2="120" y2="25" stroke="#64748b" strokeWidth="5" />
            <rect x="110" y="20" width="20" height="15" rx="3" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
            <circle cx="120" cy="27" r="4" fill="#ccff00" />
            <text x="120" y="12" fill="#15803d" fontSize="10" fontWeight="700" textAnchor="middle">CAM-01 (H: 4.5m)</text>

            {/* FOV Cone & Tilt Angle */}
            <polygon points="120,27 340,130 680,130" fill="#10b981" fillOpacity="0.09" />
            <line x1="120" y1="27" x2="340" y2="130" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="120" y1="27" x2="680" y2="130" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Virtual Speed Trap Baseline at 20m */}
            <line x1="480" y1="110" x2="480" y2="145" stroke="#ef4444" strokeWidth="2.5" />
            <rect x="440" y="85" width="80" height="22" rx="4" fill="#ef4444" />
            <text x="480" y="100" fill="#ffffff" fontSize="9" fontWeight="800" textAnchor="middle">TRIGGER LINE</text>

            {/* Distance Markers */}
            <text x="340" y="148" fill="#64748b" fontSize="9" fontWeight="600" textAnchor="middle">15m Mark</text>
            <text x="480" y="148" fill="#ef4444" fontSize="9" fontWeight="700" textAnchor="middle">20m (Baseline)</text>
            <text x="680" y="148" fill="#64748b" fontSize="9" fontWeight="600" textAnchor="middle">35m Mark</text>

            {/* Tilt Angle Arc */}
            <path d="M120 50 A 25 25 0 0 1 142 42" stroke="#f59e0b" strokeWidth="2" fill="none" />
            <text x="152" y="48" fill="#f59e0b" fontSize="9" fontWeight="700">Tilt: 28°</text>

            {/* Target Car in Zone */}
            <g transform="translate(435, 105)">
              <rect x="0" y="0" width="45" height="22" rx="4" fill="#0f172a" stroke="#10b981" strokeWidth="1" />
              <rect x="6" y="4" width="16" height="12" rx="2" fill="#1e293b" />
              <circle cx="10" cy="22" r="3" fill="#000000" />
              <circle cx="35" cy="22" r="3" fill="#000000" />
              <circle cx="43" cy="11" r="2" fill="#ccff00" />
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
              <Car size={64} />
              <div className="detectBox carBounding modalCar">
                <span className="detectLabel">Speeding · 96%</span>
              </div>
              <div className="detectBox plateBounding modalPlate">
                <span className="detectPlate">{item.plate}</span>
              </div>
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
// LOGIN PAGE (Nature-Inspired Clean Editorial Standard)
// Clean, uncluttered implementation with all requested red-annotated items removed:
// 1. Removed avatar stack & badge cluster from left glass card.
// 2. Fixed right card shape to clean rounded geometry without wavy cutout cutting text.
// 3. Removed bottom Google SSO row.
// --------------------------------------------------------------------------
function LoginPage({ onLogin }) {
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
      {/* ================================================================
          LEFT HALF: 50% Dynamic Tilted Card Showcase & Floating Squircle Chips
          ================================================================ */}
      <div className="splitShowcaseSide">
        {/* Brand Row at Top Left (Like Salesai in reference) */}
        <div className="splitBrandRow">
          <div className="splitBrandIcon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M12 7V12L15.5 14" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="12" r="2.2" fill="#ffffff" />
            </svg>
          </div>
          <span className="splitBrandTitle">CAMPUSPEED</span>
        </div>

        {/* Tilted Deck Viewport (Bleeding off edges at -13deg) */}
        <div className="tiltedDeckViewport">
          <div className="tiltedDeck">
            {/* Column 1 */}
            <div className="tiltedCol">
              {/* Card 1: Stacked Rounded Blocks Chart Card (Matching user reference image) */}
              <div className="tiltedCard deckChartCard">
                <div className="deckCardHeaderRow">
                  <span className="deckCardTag">Speed Telemetry</span>
                  <MoreVertical size={16} color="#94a3b8" style={{ cursor: 'pointer' }} />
                </div>
                <div className="deckValuesTopRow">
                  <span className="deckSubValue">1,142</span>
                  <span className="deckMainValue">1,284</span>
                </div>
                <div className="deckAlluvialWrapper">
                  <svg className="alluvialFlowSvg" viewBox="0 0 200 110" preserveAspectRatio="none">
                    <polygon points="66,54 134,36 134,74 66,82" fill="rgba(16, 185, 129, 0.16)" />
                    <polygon points="66,87 134,79 134,101 66,105" fill="rgba(252, 211, 77, 0.22)" />
                  </svg>
                  <div className="stackedPillarCol">
                    <div className="stackedBlocksGroup">
                      <div className="stackedBlock blockGreen1" />
                      <div className="stackedBlock blockAmber1" />
                      <div className="stackedBlock blockCoral1" />
                    </div>
                    <span className="pillarLabel">AM Peak</span>
                  </div>
                  <div className="stackedPillarCol">
                    <div className="stackedBlocksGroup">
                      <div className="stackedBlock blockGreen2" />
                      <div className="stackedBlock blockAmber2" />
                      <div className="stackedBlock blockCoral2" />
                    </div>
                    <span className="pillarLabel">PM Peak</span>
                  </div>
                </div>
                <div className="deckCardPillsRow">
                  <span className="deckChip"><span className="deckChipDot dotGreen" /> Pass</span>
                  <span className="deckChip"><span className="deckChipDot dotAmber" /> Warning</span>
                  <span className="deckChip"><span className="deckChipDot dotCoral" /> Over Limit</span>
                </div>
              </div>

              {/* Card 2: Audited Vehicles Card (Matching reference card) */}
              <div className="tiltedCard deckAuditCard">
                <div className="deckCardLabelRow">
                  <div className="deckCardTitleWrap">
                    <div className="deckIconPill">
                      <CarGlassIcon size={16} />
                    </div>
                    <span className="deckCardTitle">Audited Today</span>
                  </div>
                  <MoreVertical size={16} color="#94a3b8" style={{ cursor: 'pointer' }} />
                </div>
                <div className="deckAuditNumber">1,284</div>
                <div className="deckTrendRow">
                  <span className="deckTrendBadge">
                    <ArrowUpRight size={13} strokeWidth={2.6} /> 13.6%
                  </span>
                  <span className="deckTrendSub">from last month</span>
                </div>
              </div>
            </div>

            {/* Column 2 (Staggered) */}
            <div className="tiltedCol" style={{ marginTop: '-48px' }}>
              {/* Card 3: Status Tags Card (Top Right) */}
              <div className="tiltedCard deckPillsCard">
                <div className="deckTopPillsWrap">
                  <span className="deckPillTag">
                    <span className="deckChipDot dotGreen" /> CAM-01 Active
                  </span>
                  <span className="deckPillTag">
                    <span className="deckChipDot dotAmber" /> AWS IoT Core
                  </span>
                </div>
              </div>

              {/* Card 4: Compliance Metric Card */}
              <div className="tiltedCard deckMetricCard">
                <div className="deckCardLabelRow">
                  <div className="deckCardTitleWrap">
                    <div className="deckIconPill" style={{ background: 'rgba(2, 132, 199, 0.12)', color: '#0284c7' }}>
                      <ShieldAlertGlassIcon size={16} />
                    </div>
                    <span className="deckCardTitle">Compliance Rate</span>
                  </div>
                  <MoreVertical size={16} color="#94a3b8" style={{ cursor: 'pointer' }} />
                </div>
                <div className="deckAuditNumber">93.3%</div>
                <div className="deckTrendRow">
                  <span className="deckTrendBadge" style={{ background: 'rgba(2, 132, 199, 0.12)', color: '#0284c7' }}>
                    <ArrowUpRight size={13} strokeWidth={2.6} /> 5.4%
                  </span>
                  <span className="deckTrendSub">vs last week</span>
                </div>
              </div>

              {/* Card 5: Real-time Telemetry & Latency (Matching Impressions card) */}
              <div className="tiltedCard deckMetricCard">
                <div className="deckCardLabelRow">
                  <div className="deckCardTitleWrap">
                    <div className="deckIconPill" style={{ background: 'rgba(124, 58, 237, 0.12)', color: '#7c3aed' }}>
                      <ZapGlassIcon size={16} />
                    </div>
                    <span className="deckCardTitle">Edge Latency</span>
                  </div>
                  <MoreVertical size={16} color="#94a3b8" style={{ cursor: 'pointer' }} />
                </div>
                <div className="deckAuditNumber">0.02s</div>
                <div className="deckTrendRow">
                  <span className="deckTrendBadge">
                    <ArrowUpRight size={13} strokeWidth={2.6} /> 6.2%
                  </span>
                  <span className="deckTrendSub">30 FPS · Sony IMX219</span>
                </div>
              </div>

              {/* Card 6: Registered Fleet (Matching New Users card) */}
              <div className="tiltedCard deckMetricCard">
                <div className="deckCardLabelRow">
                  <div className="deckCardTitleWrap">
                    <div className="deckIconPill" style={{ background: 'rgba(249, 115, 22, 0.12)', color: '#f97316' }}>
                      <UsersGlassIcon size={16} />
                    </div>
                    <span className="deckCardTitle">New Passes</span>
                  </div>
                  <MoreVertical size={16} color="#94a3b8" style={{ cursor: 'pointer' }} />
                </div>
                <div className="deckAuditNumber">218</div>
                <div className="deckTrendRow">
                  <span className="deckTrendBadge" style={{ background: 'rgba(249, 115, 22, 0.12)', color: '#ea580c' }}>
                    <ArrowUpRight size={13} strokeWidth={2.6} /> 8.2%
                  </span>
                  <span className="deckTrendSub">Campus Permits</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating 3D Squircle Chips (Directly matching Amazon & Shopify chips in reference) */}
        {/* HERO CHIP 1: Center AWS Squircle Chip (like Amazon 'a' chip) */}
        <div className="floatingSquircleChip chipAwsCenter" title="Amazon Web Services IoT Architecture">
          <img src={awsBrandDarkSvg} alt="AWS" className="squircleLogoImg" />
        </div>

        {/* HERO CHIP 2: Bottom Raspberry Pi Squircle Chip (like Shopify bag chip) */}
        <div className="floatingSquircleChip chipRaspberryBottom" title="Raspberry Pi 4 Edge Gateway">
          <img src={raspberryPiSvg} alt="Raspberry Pi" className="squircleRpiImg" />
        </div>

        <div /> {/* bottom spacer */}
      </div>

      {/* ================================================================
          RIGHT HALF: 50% Clean White Auth Panel (Matching reference right side)
          ================================================================ */}
      <div className="splitAuthPanel">
        <div className="splitAuthBox">
          <h1 className="splitAuthTitle">Sign in to CAMPUSPEED</h1>

          <form onSubmit={submit}>
            {error && (
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '10px 14px', marginBottom: '16px', color: '#b91c1c', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={15} />
                <span>{error}</span>
              </div>
            )}

            <div className="splitInputGroup">
              <div className="splitField">
                <input
                  type="email"
                  className="splitInput"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                />
              </div>

              <div className="splitField">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="splitInput"
                  placeholder="Password"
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
              Sign in
            </button>
          </form>

          {/* Trust Footer */}
          <div className="splitTrustBadge">
            <ShieldCheck size={13} color="#10b981" />
            <span>Amazon Cognito &amp; AWS IoT Core Encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// REUSABLE MICRO-COMPONENTS (shadcn/ui Standard)
// --------------------------------------------------------------------------
function KpiCard({ icon: Icon, label, value, unit, sub, color = '#10b981' }) {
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
