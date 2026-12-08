import { Link } from 'react-router-dom'
import { LockKeyhole, Database, ArrowLeft } from 'lucide-react'

export default function AdminPage() {
  return <main className="admin-placeholder" dir="rtl">
    <div className="admin-box">
      <div className="admin-logo">N<span>✦</span></div>
      <p className="admin-overline">NOVA PRIME / CONTENT MANAGEMENT</p>
      <h1>لوحة إدارة الموقع</h1>
      <p className="admin-desc">واجهة الإدارة جاهزة للمرحلة التالية. سنربط تسجيل الدخول والمشاريع والخدمات والرسائل بقاعدة Supabase قبل تفعيل أي صلاحيات.</p>
      <div className="admin-status"><LockKeyhole size={18} /><span>نظام الإدارة بانتظار إعداد المصادقة</span></div>
      <div className="admin-status"><Database size={18} /><span>قاعدة البيانات: لم يتم الربط بعد</span></div>
      <Link className="admin-back" to="/"><ArrowLeft size={16} /> العودة للموقع التعريفي</Link>
    </div>
  </main>
}