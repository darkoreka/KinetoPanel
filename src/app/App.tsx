import { useState, useMemo } from "react";
import {
  LayoutDashboard,
  Users,
  Video,
  CalendarDays,
  DollarSign,
  Bell,
  Search,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Activity,
  Moon,
  Sun,
  Plus,
  Filter,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  UserCircle2,
  LogOut,
  Settings,
  BarChart3,
  ArrowUpRight,
  SlidersHorizontal,
  ChevronRight,
  X,
  Eye,
  EyeOff,
  Mail,
  Lock,
  Heart,
  Grid3x3,
  List,
  Download,
  ArrowRightLeft,
  Star,
  MapPin,
  Phone,
  Calendar,
  Zap,
  Play,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { toast } from "sonner";

// ─── Types ───────────────────────────────────────────────────────────────────

type ThemeMode = "light" | "dark";
type UserRole = "Clinic Admin" | "Trainer";
type TxStatus = "Success" | "Pending" | "Failed";
type NavItem = { id: string; label: string; icon: React.ReactNode };
type ViewMode = "grid" | "list";
type PatientStatus = "Active" | "Inactive" | "Pending";
type VideoCategory = "Rehabilitation" | "Strength" | "Flexibility" | "Core";
type SortBy = "name" | "date" | "status" | "revenue";

// ─── Data ────────────────────────────────────────────────────────────────────

const revenueData = [
  { month: "Jan", revenue: 18400, patients: 42 },
  { month: "Feb", revenue: 22100, patients: 51 },
  { month: "Mar", revenue: 19800, patients: 47 },
  { month: "Apr", revenue: 27300, patients: 63 },
  { month: "May", revenue: 24600, patients: 58 },
  { month: "Jun", revenue: 31200, patients: 74 },
  { month: "Jul", revenue: 28900, patients: 69 },
  { month: "Aug", revenue: 35400, patients: 82 },
  { month: "Sep", revenue: 33100, patients: 78 },
  { month: "Oct", revenue: 38700, patients: 91 },
  { month: "Nov", revenue: 41200, patients: 97 },
  { month: "Dec", revenue: 44800, patients: 106 },
];

const transactions: {
  id: string;
  patient: string;
  avatar: string;
  status: TxStatus;
  date: string;
  amount: number;
  service: string;
}[] = [
    { id: "TX-0041", patient: "Ava Richardson", avatar: "AR", status: "Success", date: "24 Jun 2026", amount: 185, service: "Spinal Rehab Session" },
    { id: "TX-0040", patient: "Marcus Webb", avatar: "MW", status: "Pending", date: "23 Jun 2026", amount: 120, service: "Knee Physio – 60 min" },
    { id: "TX-0039", patient: "Priya Nair", avatar: "PN", status: "Success", date: "22 Jun 2026", amount: 240, service: "Monthly Exercise Plan" },
    { id: "TX-0038", patient: "Tomás Herrera", avatar: "TH", status: "Failed", date: "21 Jun 2026", amount: 95, service: "Initial Assessment" },
    { id: "TX-0037", patient: "Jin-soo Park", avatar: "JP", status: "Success", date: "20 Jun 2026", amount: 175, service: "Shoulder Mobility" },
    { id: "TX-0036", patient: "Lena Kaufmann", avatar: "LK", status: "Pending", date: "19 Jun 2026", amount: 310, service: "12-Session Package" },
    { id: "TX-0035", patient: "Oluwaseun Bello", avatar: "OB", status: "Success", date: "18 Jun 2026", amount: 145, service: "Post-Op Recovery" },
  ];

const appointments = [
  { id: 1, patient: "Ava Richardson", time: "09:00 – 09:50", therapist: "Dr. Mei-Lin Zhao", type: "Spinal Rehab", color: "bg-teal-500" },
  { id: 2, patient: "Marcus Webb", time: "10:15 – 11:00", therapist: "Dr. James Okafor", type: "Knee Physio", color: "bg-cyan-500" },
  { id: 3, patient: "Priya Nair", time: "11:30 – 12:15", therapist: "Dr. Mei-Lin Zhao", type: "Core Strengthening", color: "bg-indigo-500" },
  { id: 4, patient: "Tomás Herrera", time: "13:00 – 13:45", therapist: "Dr. Aisha Malik", type: "Post-Op Recovery", color: "bg-amber-500" },
  { id: 5, patient: "Jin-soo Park", time: "14:30 – 15:15", therapist: "Dr. James Okafor", type: "Shoulder Mobility", color: "bg-teal-500" },
];

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { id: "patients", label: "Patients", icon: <Users size={18} /> },
  { id: "videos", label: "Exercise Videos", icon: <Video size={18} /> },
  { id: "calendar", label: "Calendar", icon: <CalendarDays size={18} /> },
  { id: "financials", label: "Financials", icon: <DollarSign size={18} /> },
];

// Mock Patients Data
const patients: {
  id: string;
  name: string;
  avatar: string;
  status: PatientStatus;
  phone: string;
  email: string;
  condition: string;
  therapist: string;
  joinDate: string;
  nextAppointment: string;
}[] = [
  { id: "P001", name: "Ava Richardson", avatar: "AR", status: "Active", phone: "+1-555-0101", email: "ava@example.com", condition: "Spinal Rehab", therapist: "Dr. Mei-Lin Zhao", joinDate: "15 Jan 2026", nextAppointment: "26 Jun 2026" },
  { id: "P002", name: "Marcus Webb", avatar: "MW", status: "Active", phone: "+1-555-0102", email: "marcus@example.com", condition: "Knee Physio", therapist: "Dr. James Okafor", joinDate: "10 Feb 2026", nextAppointment: "25 Jun 2026" },
  { id: "P003", name: "Priya Nair", avatar: "PN", status: "Active", phone: "+1-555-0103", email: "priya@example.com", condition: "Core Strengthening", therapist: "Dr. Mei-Lin Zhao", joinDate: "22 Mar 2026", nextAppointment: "26 Jun 2026" },
  { id: "P004", name: "Tomás Herrera", avatar: "TH", status: "Pending", phone: "+1-555-0104", email: "tomas@example.com", condition: "Post-Op Recovery", therapist: "Dr. Aisha Malik", joinDate: "05 Apr 2026", nextAppointment: "27 Jun 2026" },
  { id: "P005", name: "Jin-soo Park", avatar: "JP", status: "Active", phone: "+1-555-0105", email: "jin@example.com", condition: "Shoulder Mobility", therapist: "Dr. James Okafor", joinDate: "18 May 2026", nextAppointment: "28 Jun 2026" },
  { id: "P006", name: "Lena Kaufmann", avatar: "LK", status: "Active", phone: "+1-555-0106", email: "lena@example.com", condition: "General Fitness", therapist: "Dr. Aisha Malik", joinDate: "02 Jun 2026", nextAppointment: "25 Jun 2026" },
  { id: "P007", name: "Oluwaseun Bello", avatar: "OB", status: "Inactive", phone: "+1-555-0107", email: "oluwaseun@example.com", condition: "Recovery Program", therapist: "Dr. Mei-Lin Zhao", joinDate: "10 May 2026", nextAppointment: "—" },
];

// Mock Videos Data
const videos: {
  id: string;
  title: string;
  category: VideoCategory;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  therapist: string;
  views: number;
  thumbnail: string;
  description: string;
}[] = [
  { id: "V001", title: "Lower Back Stretch Routine", category: "Flexibility", duration: "12:45", difficulty: "Beginner", therapist: "Dr. Mei-Lin Zhao", views: 1250, thumbnail: "🧘", description: "Gentle stretches for lower back relief" },
  { id: "V002", title: "Core Activation Exercises", category: "Core", duration: "18:30", difficulty: "Intermediate", therapist: "Dr. Aisha Malik", views: 892, thumbnail: "💪", description: "Build core strength with targeted exercises" },
  { id: "V003", title: "Shoulder Mobility Drills", category: "Rehabilitation", duration: "15:20", difficulty: "Beginner", therapist: "Dr. James Okafor", views: 645, thumbnail: "🔄", description: "Improve shoulder range of motion" },
  { id: "V004", title: "Advanced Strength Training", category: "Strength", duration: "25:15", difficulty: "Advanced", therapist: "Dr. Mei-Lin Zhao", views: 523, thumbnail: "🏋️", description: "Progressive strength building program" },
  { id: "V005", title: "Post-Op Recovery Week 1", category: "Rehabilitation", duration: "10:00", difficulty: "Beginner", therapist: "Dr. Aisha Malik", views: 340, thumbnail: "🩹", description: "Safe movements after surgery" },
  { id: "V006", title: "Balance & Stability Training", category: "Strength", duration: "14:10", difficulty: "Intermediate", therapist: "Dr. James Okafor", views: 767, thumbnail: "⚖️", description: "Improve proprioception and balance" },
];

// Mock Calendar Events
const calendarEvents: {
  id: string;
  title: string;
  date: string;
  time: string;
  patient: string;
  therapist: string;
  type: string;
  status: "Scheduled" | "Completed" | "Cancelled";
}[] = [
  { id: "E001", title: "Spinal Rehab Session", date: "26 Jun 2026", time: "09:00", patient: "Ava Richardson", therapist: "Dr. Mei-Lin Zhao", type: "Appointment", status: "Scheduled" },
  { id: "E002", title: "Knee Physio Followup", date: "26 Jun 2026", time: "10:30", patient: "Marcus Webb", therapist: "Dr. James Okafor", type: "Appointment", status: "Scheduled" },
  { id: "E003", title: "Core Strengthening", date: "26 Jun 2026", time: "14:00", patient: "Priya Nair", therapist: "Dr. Mei-Lin Zhao", type: "Appointment", status: "Scheduled" },
  { id: "E004", title: "Team Meeting", date: "26 Jun 2026", time: "16:00", patient: "—", therapist: "All Staff", type: "Meeting", status: "Scheduled" },
  { id: "E005", title: "Recovery Session", date: "27 Jun 2026", time: "09:30", patient: "Tomás Herrera", therapist: "Dr. Aisha Malik", type: "Appointment", status: "Scheduled" },
];

// Mock Financial Data
const financials: {
  id: string;
  type: "Revenue" | "Expense";
  category: string;
  amount: number;
  date: string;
  therapist: string;
  description: string;
}[] = [
  { id: "F001", type: "Revenue", category: "Sessions", amount: 185, date: "24 Jun 2026", therapist: "Dr. Mei-Lin Zhao", description: "Spinal Rehab Session" },
  { id: "F002", type: "Revenue", category: "Packages", amount: 310, date: "23 Jun 2026", therapist: "Dr. Aisha Malik", description: "12-Session Package" },
  { id: "F003", type: "Expense", category: "Equipment", amount: 450, date: "22 Jun 2026", therapist: "Admin", description: "Foam rollers & mats" },
  { id: "F004", type: "Revenue", category: "Sessions", amount: 150, date: "21 Jun 2026", therapist: "Dr. James Okafor", description: "Consultation" },
  { id: "F005", type: "Expense", category: "Utilities", amount: 280, date: "20 Jun 2026", therapist: "Admin", description: "Monthly utilities" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: TxStatus }) {
  const map: Record<TxStatus, { icon: React.ReactNode; cls: string; label: string }> = {
    Success: {
      icon: <CheckCircle2 size={12} />,
      cls: "text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-950/40 dark:border-emerald-900",
      label: "Success",
    },
    Pending: {
      icon: <AlertCircle size={12} />,
      cls: "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-950/40 dark:border-amber-900",
      label: "Pending",
    },
    Failed: {
      icon: <XCircle size={12} />,
      cls: "text-rose-700 bg-rose-50 border-rose-200 dark:text-rose-400 dark:bg-rose-950/40 dark:border-rose-900",
      label: "Failed",
    },
  };
  const { icon, cls, label } = map[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${cls}`}>
      {icon} {label}
    </span>
  );
}

function AvatarChip({ initials, color }: { initials: string; color?: string }) {
  const colors = ["bg-teal-500", "bg-cyan-500", "bg-indigo-500", "bg-violet-500", "bg-amber-500", "bg-rose-500"];
  const bg = color ?? colors[initials.charCodeAt(0) % colors.length];
  return (
    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${bg} text-white text-xs font-semibold shrink-0`}>
      {initials}
    </span>
  );
}

function KpiCard({
  title,
  value,
  trend,
  trendPositive,
  icon,
  subtext,
}: {
  title: string;
  value: string;
  trend: string;
  trendPositive: boolean;
  icon: React.ReactNode;
  subtext: string;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 flex flex-col gap-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
          <p className="mt-1.5 text-2xl font-semibold text-foreground tracking-tight">{value}</p>
        </div>
        <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-primary shrink-0">
          {icon}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span
          className={`flex items-center gap-1 text-xs font-medium ${trendPositive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
            }`}
        >
          {trendPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {trend}
        </span>
        <span className="text-xs text-muted-foreground">{subtext}</span>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-sm">
        <p className="font-medium text-foreground mb-1">{label}</p>
        {payload.map((entry: any) => (
          <p key={entry.name} style={{ color: entry.color }} className="flex gap-2">
            <span className="text-muted-foreground">{entry.name === "revenue" ? "Revenue" : "Patients"}:</span>
            <span className="font-medium">
              {entry.name === "revenue" ? `$${entry.value.toLocaleString()}` : entry.value}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ─── Modal Components ─────────────────────────────────────────────────────────

function Modal({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card border border-border rounded-xl shadow-lg w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function AppointmentModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState({
    patient: "",
    date: "",
    time: "",
    therapist: "",
    type: "General Session",
  });

  const handleSubmit = () => {
    if (formData.patient && formData.date && formData.time && formData.therapist) {
      toast.success("Appointment scheduled successfully!");
      onClose();
    } else {
      toast.error("Please fill in all fields");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Schedule New Appointment">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground">Patient *</label>
          <select
            value={formData.patient}
            onChange={(e) => setFormData({ ...formData, patient: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
          >
            <option value="">Select a patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Date *</label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Time *</label>
          <input
            type="time"
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Therapist *</label>
          <select
            value={formData.therapist}
            onChange={(e) => setFormData({ ...formData, therapist: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
          >
            <option value="">Select therapist</option>
            <option>Dr. Mei-Lin Zhao</option>
            <option>Dr. James Okafor</option>
            <option>Dr. Aisha Malik</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Session Type</label>
          <select
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
          >
            <option>General Session</option>
            <option>Evaluation</option>
            <option>Therapy</option>
            <option>Follow-up</option>
          </select>
        </div>
        <button
          onClick={handleSubmit}
          className="w-full mt-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Schedule Appointment
        </button>
      </div>
    </Modal>
  );
}

function PatientModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    condition: "",
    therapist: "",
  });

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.phone) {
      toast.success("Patient added successfully!");
      onClose();
    } else {
      toast.error("Please fill in required fields");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Patient">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground">Full Name *</label>
          <input
            type="text"
            placeholder="Patient name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Email *</label>
          <input
            type="email"
            placeholder="patient@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Phone *</label>
          <input
            type="tel"
            placeholder="+1-555-0000"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Condition</label>
          <input
            type="text"
            placeholder="Medical condition"
            value={formData.condition}
            onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Assign Therapist</label>
          <select
            value={formData.therapist}
            onChange={(e) => setFormData({ ...formData, therapist: e.target.value })}
            className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
          >
            <option value="">Select therapist (optional)</option>
            <option>Dr. Mei-Lin Zhao</option>
            <option>Dr. James Okafor</option>
            <option>Dr. Aisha Malik</option>
          </select>
        </div>
        <button
          onClick={handleSubmit}
          className="w-full mt-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Add Patient
        </button>
      </div>
    </Modal>
  );
}

function SettingsModal({
  isOpen,
  onClose,
  theme,
  onThemeChange,
}: {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}) {
  const [activeTab, setActiveTab] = useState<"profile" | "notifications" | "clinic">("profile");

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Settings">
      <div className="space-y-4">
        <div className="flex gap-2 border-b border-border mb-4">
          {(["profile", "notifications", "clinic"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === "profile" && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Email Address</label>
              <input
                type="email"
                defaultValue="admin@kineto.io"
                className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
              />
            </div>
            <button
              onClick={() => toast.success("Profile updated!")}
              className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Save Changes
            </button>
          </div>
        )}

        {activeTab === "notifications" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <span className="text-sm text-foreground">Appointment Reminders</span>
              <div className="w-10 h-6 rounded-full bg-primary flex items-center px-0.5">
                <div className="w-5 h-5 rounded-full bg-white transition-transform" />
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <span className="text-sm text-foreground">Email Notifications</span>
              <div className="w-10 h-6 rounded-full bg-primary flex items-center px-0.5">
                <div className="w-5 h-5 rounded-full bg-white transition-transform" />
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <span className="text-sm text-foreground">SMS Updates</span>
              <div className="w-10 h-6 rounded-full bg-switch-background flex items-center px-0.5">
                <div className="w-5 h-5 rounded-full bg-white transition-transform" />
              </div>
            </div>
          </div>
        )}

        {activeTab === "clinic" && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Clinic Name</label>
              <input
                type="text"
                defaultValue="KinetoPanel Clinic"
                className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Location</label>
              <input
                type="text"
                defaultValue="123 Wellness St, Health City"
                className="w-full mt-1.5 px-3 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Theme</label>
              <div className="flex gap-2 mt-1.5">
                {(["light", "dark"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => onThemeChange(t)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                      theme === t
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [activeNav, setActiveNav] = useState("dashboard");
  const [role, setRole] = useState<UserRole>("Clinic Admin");
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [txSearch, setTxSearch] = useState("");
  const [txFilter, setTxFilter] = useState<"All" | TxStatus>("All");
  const [chartRange, setChartRange] = useState("Last 12 months");
  const [showRangeMenu, setShowRangeMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [globalSearch, setGlobalSearch] = useState("");
  const [patientSearch, setPatientSearch] = useState("");
  const [patientStatusFilter, setPatientStatusFilter] = useState<"All" | PatientStatus>("All");
  const [videoSearch, setVideoSearch] = useState("");
  const [videoCategory, setVideoCategory] = useState<"All" | VideoCategory>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortBy>("name");
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);

  const isDark = theme === "dark";

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const filteredTx = useMemo(() => {
    return transactions.filter((tx) => {
      const matchSearch =
        txSearch === "" ||
        tx.patient.toLowerCase().includes(txSearch.toLowerCase()) ||
        tx.id.toLowerCase().includes(txSearch.toLowerCase());
      const matchFilter = txFilter === "All" || tx.status === txFilter;
      return matchSearch && matchFilter;
    });
  }, [txSearch, txFilter]);

  const filteredPatients = useMemo(() => {
    return patients
      .filter((p) => {
        const matchSearch =
          patientSearch === "" ||
          p.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
          p.email.toLowerCase().includes(patientSearch.toLowerCase());
        const matchStatus = patientStatusFilter === "All" || p.status === patientStatusFilter;
        return matchSearch && matchStatus;
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "date") return new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime();
        if (sortBy === "status") return a.status.localeCompare(b.status);
        return 0;
      });
  }, [patientSearch, patientStatusFilter, sortBy]);

  const filteredVideos = useMemo(() => {
    return videos
      .filter((v) => {
        const matchSearch = videoSearch === "" || v.title.toLowerCase().includes(videoSearch.toLowerCase());
        const matchCategory = videoCategory === "All" || v.category === videoCategory;
        return matchSearch && matchCategory;
      })
      .sort((a, b) => (sortBy === "name" ? a.title.localeCompare(b.title) : b.views - a.views));
  }, [videoSearch, videoCategory, sortBy]);

  const chartData = useMemo(() => {
    if (chartRange === "Last 3 months") return revenueData.slice(-3);
    if (chartRange === "Last 6 months") return revenueData.slice(-6);
    return revenueData;
  }, [chartRange]);

  // Helper function to render page content
  const renderPageContent = () => {
    if (activeNav === "dashboard") {
      return (
        <>
          {/* Greeting */}
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h1 className="text-xl font-semibold text-foreground">Welcome back, Admin 👋</h1>
              <p className="text-sm text-muted-foreground mt-0.5">{today}</p>
            </div>
            <button
              onClick={() => setShowAppointmentModal(true)}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm"
            >
              <Plus size={15} /> New Appointment
            </button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <KpiCard
              title="Total Active Patients"
              value="1,284"
              trend="+12% this week"
              trendPositive={true}
              icon={<Users size={18} />}
              subtext="vs. last week"
            />
            <KpiCard
              title="Video Completion Rate"
              value="78.4%"
              trend="+3.2% this week"
              trendPositive={true}
              icon={<Video size={18} />}
              subtext="287 completed"
            />
            <KpiCard
              title="Monthly Revenue"
              value="$44,800"
              trend="+8.6% vs last mo."
              trendPositive={true}
              icon={<DollarSign size={18} />}
              subtext="December 2026"
            />
            <KpiCard
              title="Pending Appointments"
              value="23"
              trend="-4 from yesterday"
              trendPositive={false}
              icon={<CalendarDays size={18} />}
              subtext="today"
            />
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

            {/* ── Left: Chart + Table ── */}
            <div className="xl:col-span-2 flex flex-col gap-5">

              {/* Revenue chart */}
              <div className="bg-card border border-border rounded-xl p-5">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">Revenue & Patient Engagement</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">Monthly overview of financials and active patients</p>
                  </div>
                  <div className="relative">
                    <button
                      onClick={() => setShowRangeMenu(!showRangeMenu)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-input-background text-xs font-medium text-foreground hover:bg-muted transition-colors"
                    >
                      {chartRange} <ChevronDown size={12} />
                    </button>
                    {showRangeMenu && (
                      <div className="absolute right-0 top-full mt-1 w-44 bg-popover border border-border rounded-lg shadow-lg py-1 z-50">
                        {["Last 3 months", "Last 6 months", "Last 12 months"].map((r) => (
                          <button
                            key={r}
                            onClick={() => { setChartRange(r); setShowRangeMenu(false); }}
                            className={`w-full text-left px-3 py-2 text-xs transition-colors ${
                              chartRange === r ? "text-primary font-medium bg-accent" : "text-foreground hover:bg-muted"
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="patGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)"} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: isDark ? "#94a3b8" : "#64748b" }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: isDark ? "#94a3b8" : "#64748b" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 11, color: isDark ? "#94a3b8" : "#64748b", paddingTop: 12 }} />
                    <Area type="monotone" dataKey="revenue" stroke="#0d9488" strokeWidth={2} fill="url(#revGrad)" dot={false} activeDot={{ r: 4, fill: "#0d9488" }} />
                    <Area type="monotone" dataKey="patients" stroke="#06b6d4" strokeWidth={2} fill="url(#patGrad)" dot={false} activeDot={{ r: 4, fill: "#06b6d4" }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Transactions table */}
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-border flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">Recent Transactions</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">{filteredTx.length} records shown</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Search…"
                        value={txSearch}
                        onChange={(e) => setTxSearch(e.target.value)}
                        className="pl-7 pr-3 py-1.5 rounded-lg bg-input-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 w-36 transition-all"
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      {(["All", "Success", "Pending", "Failed"] as const).map((f) => (
                        <button
                          key={f}
                          onClick={() => setTxFilter(f)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            txFilter === f
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:bg-muted"
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/40">
                        <th className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Patient</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Service</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">Date</th>
                        <th className="text-right px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTx.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="text-center py-10 text-muted-foreground text-sm">
                            No transactions found.
                          </td>
                        </tr>
                      ) : (
                        filteredTx.map((tx, i) => (
                          <tr
                            key={tx.id}
                            className={`border-b border-border last:border-0 hover:bg-muted/30 transition-colors ${
                              i % 2 === 0 ? "" : "bg-muted/10"
                            }`}
                          >
                            <td className="px-5 py-3.5">
                              <div className="flex items-center gap-3">
                                <AvatarChip initials={tx.avatar} />
                                <div>
                                  <p className="text-sm font-medium text-foreground">{tx.patient}</p>
                                  <p className="text-xs text-muted-foreground font-mono">{tx.id}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3.5 hidden sm:table-cell">
                              <span className="text-xs text-muted-foreground">{tx.service}</span>
                            </td>
                            <td className="px-4 py-3.5">
                              <StatusBadge status={tx.status} />
                            </td>
                            <td className="px-4 py-3.5 hidden md:table-cell">
                              <span className="text-xs text-muted-foreground">{tx.date}</span>
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <span className="text-sm font-semibold text-foreground">${tx.amount}</span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ── Right: Schedules ── */}
            <div className="flex flex-col gap-5">

              {/* Quick stats strip */}
              <div className="bg-primary rounded-xl p-5 text-white">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium opacity-90">Today's Summary</p>
                  <ArrowUpRight size={16} className="opacity-70" />
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { label: "Sessions", val: "12" },
                    { label: "Completed", val: "7" },
                    { label: "Remaining", val: "5" },
                  ].map((s) => (
                    <div key={s.label}>
                      <p className="text-xl font-semibold">{s.val}</p>
                      <p className="text-xs opacity-70 mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Appointment list */}
              <div className="bg-card border border-border rounded-xl overflow-hidden flex-1">
                <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-semibold text-foreground">Trainer Schedules</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">Today's appointments</p>
                  </div>
                  <button
                    onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
                  >
                    <SlidersHorizontal size={12} /> Filter
                  </button>
                </div>

                <div className="flex flex-col divide-y divide-border">
                  {appointments.map((apt) => (
                    <div key={apt.id} className="px-5 py-3.5 flex gap-3 hover:bg-muted/30 transition-colors">
                      <div className={`w-1 rounded-full ${apt.color} shrink-0 self-stretch min-h-[2.5rem]`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-medium text-foreground truncate">{apt.patient}</p>
                          <span className="text-xs text-muted-foreground shrink-0 flex items-center gap-1">
                            <Clock size={11} /> {apt.time.split(" – ")[0]}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5 truncate">{apt.therapist}</p>
                        <span className="inline-block mt-1.5 text-xs px-2 py-0.5 rounded-md bg-muted text-muted-foreground">
                          {apt.type}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="px-5 py-4 border-t border-border">
                  <button
                    onClick={() => setShowAppointmentModal(true)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    <Plus size={15} /> Add New Appointment
                  </button>
                </div>
              </div>

              {/* Mini bar chart */}
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="text-sm font-semibold text-foreground mb-1">Sessions by Therapist</h3>
                <p className="text-xs text-muted-foreground mb-4">Last 30 days</p>
                <ResponsiveContainer width="100%" height={130}>
                  <BarChart
                    data={[
                      { name: "Dr. Zhao", sessions: 48 },
                      { name: "Dr. Okafor", sessions: 37 },
                      { name: "Dr. Malik", sessions: 29 },
                      { name: "Dr. Kim", sessions: 21 },
                    ]}
                    margin={{ top: 0, right: 0, left: -28, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)"} vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: isDark ? "#94a3b8" : "#64748b" }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: isDark ? "#94a3b8" : "#64748b" }} tickLine={false} axisLine={false} />
                    <Tooltip
                      cursor={{ fill: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)" }}
                      contentStyle={{
                        background: isDark ? "#131d2e" : "#fff",
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)"}`,
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="sessions" fill="#0d9488" radius={[4, 4, 0, 0]} maxBarSize={28} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      );
    } else if (activeNav === "patients") {
      return (
        <>
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h1 className="text-xl font-semibold text-foreground">Patients</h1>
              <p className="text-sm text-muted-foreground mt-0.5">{filteredPatients.length} active patients</p>
            </div>
            <button
              onClick={() => setShowPatientModal(true)}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm"
            >
              <Plus size={15} /> Add Patient
            </button>
          </div>

          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between flex-wrap gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search patients…"
                  value={patientSearch}
                  onChange={(e) => setPatientSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={patientStatusFilter}
                  onChange={(e) => setPatientStatusFilter(e.target.value as "All" | PatientStatus)}
                  className="px-3 py-2 rounded-lg bg-input-background border border-border text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Inactive">Inactive</option>
                </select>
                <div className="flex gap-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === "grid"
                        ? "bg-primary text-primary-foreground"
                        : "bg-input-background text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <Grid3x3 size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === "list"
                        ? "bg-primary text-primary-foreground"
                        : "bg-input-background text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
                {filteredPatients.map((p) => (
                  <div key={p.id} className="bg-muted/50 rounded-lg p-4 hover:shadow-md transition-shadow border border-border">
                    <div className="flex items-center gap-3 mb-3">
                      <AvatarChip initials={p.avatar} />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-foreground">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.condition}</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs text-muted-foreground mb-3">
                      <div className="flex items-center gap-2">
                        <Mail size={12} /> {p.email}
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone size={12} /> {p.phone}
                      </div>
                      <div className="flex items-center gap-2">
                        <Heart size={12} /> {p.therapist}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          p.status === "Active"
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                            : p.status === "Pending"
                            ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
                            : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                        }`}
                      >
                        {p.status}
                      </span>
                      <span className="text-xs text-muted-foreground">{p.nextAppointment}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Name</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Email</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Therapist</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Next Appointment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPatients.map((p, i) => (
                      <tr key={p.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${i % 2 === 0 ? "" : "bg-muted/10"}`}>
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-2">
                            <AvatarChip initials={p.avatar} />
                            <span className="font-medium text-foreground">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{p.email}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`text-xs font-medium px-2 py-1 rounded-full ${
                              p.status === "Active"
                                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                                : p.status === "Pending"
                                ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
                                : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{p.therapist}</td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{p.nextAppointment}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      );
    } else if (activeNav === "videos") {
      return (
        <>
          <div className="mb-6">
            <h1 className="text-xl font-semibold text-foreground">Exercise Videos</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{filteredVideos.length} videos available</p>
          </div>

          <div className="mb-6 flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 max-w-sm">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search videos…"
                value={videoSearch}
                onChange={(e) => setVideoSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
              />
            </div>
            <select
              value={videoCategory}
              onChange={(e) => setVideoCategory(e.target.value as "All" | VideoCategory)}
              className="px-3 py-2 rounded-lg bg-input-background border border-border text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
            >
              <option value="All">All Categories</option>
              <option value="Rehabilitation">Rehabilitation</option>
              <option value="Strength">Strength</option>
              <option value="Flexibility">Flexibility</option>
              <option value="Core">Core</option>
            </select>
            <div className="flex gap-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "grid"
                    ? "bg-primary text-primary-foreground"
                    : "bg-input-background text-muted-foreground hover:bg-muted"
                }`}
              >
                <Grid3x3 size={16} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === "list"
                    ? "bg-primary text-primary-foreground"
                    : "bg-input-background text-muted-foreground hover:bg-muted"
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>

          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredVideos.map((v) => (
                <div key={v.id} className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                  <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-5xl">{v.thumbnail}</div>
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-1">{v.title}</h3>
                    <p className="text-xs text-muted-foreground mb-3">{v.description}</p>
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="text-muted-foreground">{v.duration}</span>
                      <span className={`px-2 py-1 rounded-full ${
                        v.difficulty === "Beginner"
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                          : v.difficulty === "Intermediate"
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
                          : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400"
                      }`}>
                        {v.difficulty}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{v.category}</span>
                      <button className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                        <Play size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Title</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Category</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Duration</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Difficulty</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Views</th>
                      <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVideos.map((v, i) => (
                      <tr key={v.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${i % 2 === 0 ? "" : "bg-muted/10"}`}>
                        <td className="px-6 py-3 font-medium text-foreground">{v.title}</td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{v.category}</td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{v.duration}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                            v.difficulty === "Beginner"
                              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                              : v.difficulty === "Intermediate"
                              ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
                              : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400"
                          }`}>
                            {v.difficulty}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{v.views.toLocaleString()}</td>
                        <td className="px-4 py-3 text-center">
                          <button className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                            <Play size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      );
    } else if (activeNav === "calendar") {
      return (
        <>
          <div className="mb-6">
            <h1 className="text-xl font-semibold text-foreground">Calendar</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{calendarEvents.length} upcoming events</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="bg-muted/50 p-4 border-b border-border">
                  <h2 className="text-sm font-semibold text-foreground">Upcoming Events</h2>
                </div>
                <div className="divide-y divide-border">
                  {calendarEvents.map((evt) => (
                    <div key={evt.id} className="p-4 hover:bg-muted/30 transition-colors">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Calendar size={20} className="text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold text-foreground">{evt.title}</h3>
                            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                              evt.status === "Scheduled"
                                ? "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400"
                                : evt.status === "Completed"
                                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                                : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400"
                            }`}>
                              {evt.status}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{evt.patient} • {evt.therapist}</p>
                          <p className="text-xs text-muted-foreground">{evt.date} at {evt.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                <h3 className="font-semibold text-foreground mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Total Events</span>
                    <span className="font-semibold text-foreground">{calendarEvents.length}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Scheduled</span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">{calendarEvents.filter(e => e.status === "Scheduled").length}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Completed</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">{calendarEvents.filter(e => e.status === "Completed").length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      );
    } else if (activeNav === "financials") {
      return (
        <>
          <div className="mb-6">
            <h1 className="text-xl font-semibold text-foreground">Financials</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Income and expense tracking</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-xl p-4">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 uppercase">Total Revenue</p>
              <p className="text-2xl font-semibold text-emerald-900 dark:text-emerald-200 mt-1">$1,395</p>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-1">Last 5 transactions</p>
            </div>
            <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-xl p-4">
              <p className="text-xs font-medium text-rose-700 dark:text-rose-400 uppercase">Total Expenses</p>
              <p className="text-2xl font-semibold text-rose-900 dark:text-rose-200 mt-1">$730</p>
              <p className="text-xs text-rose-700 dark:text-rose-400 mt-1">Last 2 transactions</p>
            </div>
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
              <p className="text-xs font-medium text-primary uppercase">Net Income</p>
              <p className="text-2xl font-semibold text-foreground mt-1">$665</p>
              <p className="text-xs text-muted-foreground mt-1">This period</p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="bg-muted/50 px-6 py-4 border-b border-border">
              <h2 className="text-sm font-semibold text-foreground">Transactions</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="text-left px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Category</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Description</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Person</th>
                    <th className="text-right px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {financials.map((f, i) => (
                    <tr key={f.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${i % 2 === 0 ? "" : "bg-muted/10"}`}>
                      <td className="px-6 py-3 text-xs text-muted-foreground">{f.date}</td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{f.category}</td>
                      <td className="px-4 py-3 text-sm font-medium text-foreground">{f.description}</td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{f.therapist}</td>
                      <td className={`px-6 py-3 text-right font-semibold ${
                        f.type === "Revenue" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                      }`}>
                        {f.type === "Revenue" ? "+" : "-"}${f.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      );
    }
  };

  return (
    <div className={isDark ? "dark" : ""} style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="min-h-screen bg-background text-foreground flex">

        {/* ── Sidebar ── */}
        <aside
          className={`
            ${sidebarOpen ? "w-60" : "w-16"}
            shrink-0 h-screen sticky top-0 flex flex-col border-r border-border bg-sidebar transition-all duration-300
          `}
        >
          {/* Logo */}
          <div className="h-16 flex items-center gap-3 px-4 border-b border-border shrink-0">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <Activity size={16} className="text-white" />
            </div>
            {sidebarOpen && (
              <span className="font-semibold text-sm text-foreground tracking-tight">KinetoPanel</span>
            )}
          </div>

          {/* Nav */}
          <nav className="flex-1 px-2 py-4 overflow-y-auto flex flex-col gap-0.5">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveNav(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 text-left
                    ${isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }
                  `}
                >
                  <span className="shrink-0">{item.icon}</span>
                  {sidebarOpen && <span>{item.label}</span>}
                  {sidebarOpen && isActive && <ChevronRight size={14} className="ml-auto opacity-70" />}
                </button>
              );
            })}
          </nav>

          {/* Bottom */}
          <div className="px-2 pb-4 border-t border-border pt-3 flex flex-col gap-2">
            {/* Dark mode toggle */}
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all"
            >
              <span className="shrink-0">{isDark ? <Sun size={18} /> : <Moon size={18} />}</span>
              {sidebarOpen && <span>{isDark ? "Light Mode" : "Dark Mode"}</span>}
              {sidebarOpen && (
                <div
                  className={`ml-auto w-9 h-5 rounded-full transition-colors duration-200 flex items-center px-0.5 ${isDark ? "bg-primary" : "bg-switch-background"
                    }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${isDark ? "translate-x-4" : "translate-x-0"
                      }`}
                  />
                </div>
              )}
            </button>

            {/* User profile */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebar-accent transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-semibold shrink-0">
                  CA
                </div>
                {sidebarOpen && (
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">Clinic Admin</p>
                    <p className="text-xs text-muted-foreground truncate">admin@kineto.io</p>
                  </div>
                )}
                {sidebarOpen && <ChevronDown size={14} className="shrink-0 text-muted-foreground" />}
              </button>
              {showUserMenu && sidebarOpen && (
                <div className="absolute bottom-full left-0 w-full mb-1 bg-popover border border-border rounded-lg shadow-lg py-1 z-50">
                  <button
                    onClick={() => {
                      setShowSettingsModal(true);
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                  >
                    <Settings size={14} /> Settings
                  </button>
                  <button
                    onClick={() => toast.info("Logged out successfully")}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-muted transition-colors"
                  >
                    <LogOut size={14} /> Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* ── Main ── */}
        <div className="flex-1 flex flex-col min-w-0">

          {/* ── Header ── */}
          <header className="h-16 flex items-center gap-4 px-6 border-b border-border bg-card shrink-0 sticky top-0 z-30">
            {/* Sidebar toggle */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-md text-muted-foreground hover:bg-muted transition-colors"
            >
              <BarChart3 size={18} />
            </button>

            {/* Search */}
            <div className="flex-1 max-w-sm relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search patients, videos, bills…"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-input-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 transition-all"
              />
            </div>

            <div className="ml-auto flex items-center gap-3">
              {/* Role switcher */}
              <div className="relative">
                <button
                  onClick={() => setShowRoleMenu(!showRoleMenu)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-input-background text-sm font-medium text-foreground hover:bg-muted transition-colors"
                >
                  <UserCircle2 size={15} className="text-primary" />
                  <span className="hidden sm:inline">View as:</span>
                  <span className="text-primary">{role}</span>
                  <ChevronDown size={14} className="text-muted-foreground" />
                </button>
                {showRoleMenu && (
                  <div className="absolute right-0 top-full mt-1 w-44 bg-popover border border-border rounded-lg shadow-lg py-1 z-50">
                    {(["Clinic Admin", "Trainer"] as UserRole[]).map((r) => (
                      <button
                        key={r}
                        onClick={() => { setRole(r); setShowRoleMenu(false); }}
                        className={`w-full text-left px-3 py-2 text-sm transition-colors ${role === r
                            ? "text-primary font-medium bg-accent"
                            : "text-foreground hover:bg-muted"
                          }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Notifications */}
              <button className="relative p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors">
                <Bell size={18} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive border-2 border-card" />
              </button>
            </div>
          </header>

          {/* ── Scrollable content ── */}
          <main className="flex-1 overflow-y-auto px-6 py-6 [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]">
            {renderPageContent()}
          </main>
        </div>
      </div>

      {/* ── Modals ── */}
      <AppointmentModal isOpen={showAppointmentModal} onClose={() => setShowAppointmentModal(false)} />
      <PatientModal isOpen={showPatientModal} onClose={() => setShowPatientModal(false)} />
      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        theme={theme}
        onThemeChange={setTheme}
      />
    </div>
  );
}
