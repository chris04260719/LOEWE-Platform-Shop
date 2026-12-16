import { FormEvent, useState } from 'react';
import { BOUTIQUES } from '../data/products';
import {
  BoutiqueAppointment,
  CategoryId,
  ClientProfile,
  OrderRecord,
  ViewRoute,
} from '../types';

interface MemberViewProps {
  profile: ClientProfile;
  orders: OrderRecord[];
  appointments: BoutiqueAppointment[];
  onSaveProfile: (profile: ClientProfile) => void;
  onBookAppointment: (appt: Omit<BoutiqueAppointment, 'id'>) => void;
  onNavigate: (view: ViewRoute, category?: CategoryId) => void;
}

export function MemberView({
  profile,
  orders,
  appointments,
  onSaveProfile,
  onBookAppointment,
  onNavigate,
}: MemberViewProps) {
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [preferredBoutique, setPreferredBoutique] = useState(profile.preferredBoutique);
  const [profileSaved, setProfileSaved] = useState(false);

  const [apptBoutique, setApptBoutique] = useState(profile.preferredBoutique || BOUTIQUES[0]);
  const [apptDate, setApptDate] = useState('2026-12-15');
  const [apptSlot, setApptSlot] = useState('14:30');
  const [apptService, setApptService] = useState('2026 秋冬新品一對一鑑賞');
  const [apptNote, setApptNote] = useState('');
  const [apptSaved, setApptSaved] = useState(false);

  const handleProfileSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      name: name.trim() || profile.name,
      email: email.trim() || profile.email,
      phone: phone.trim() || profile.phone,
      preferredBoutique,
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2200);
  };

  const handleAppointmentSubmit = (e: FormEvent) => {
    e.preventDefault();
    onBookAppointment({
      boutique: apptBoutique,
      date: apptDate,
      timeSlot: apptSlot,
      service: apptService,
      note: apptNote.trim(),
    });
    setApptNote('');
    setApptSaved(true);
    setTimeout(() => setApptSaved(false), 2400);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 md:px-8 py-6 flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-secondary">
            PRIVATE CLIENTELING
          </span>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-light-on-surface">
            會員中心與私人預約
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('wishlist')}
          className="font-label text-[12px] tracking-[0.6px] font-bold text-light-primary hover:underline cursor-pointer"
        >
          查看我的收藏 →
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Client Profile + Appointment Form */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <form
            onSubmit={handleProfileSubmit}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-5 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
                貴賓基本資料
              </h2>
              <span className="font-body text-[12px] text-light-on-surface-variant">
                主要專櫃：{preferredBoutique}
              </span>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                姓名
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3 py-2 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant text-[14px] focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                聯絡電話
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="px-3 py-2 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant text-[14px] focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                電子信箱
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-3 py-2 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant text-[14px] focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                常駐服務精品店
              </span>
              <select
                value={preferredBoutique}
                onChange={(e) => setPreferredBoutique(e.target.value)}
                className="px-3 py-2 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant text-[14px] focus:border-light-primary focus:outline-none"
              >
                {BOUTIQUES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex items-center justify-between pt-1">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[12px] tracking-[0.6px] font-bold hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                儲存資料
              </button>
              {profileSaved && (
                <span className="text-[12px] text-light-primary font-medium">已儲存變更</span>
              )}
            </div>
          </form>

          {/* Boutique Appointment Booking */}
          <form
            onSubmit={handleAppointmentSubmit}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-5 flex flex-col gap-4"
          >
            <h2 className="font-headline text-[22px] font-semibold text-light-on-surface border-b border-light-outline-variant pb-3">
              預約專櫃一對一鑑賞
            </h2>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                預約門市
              </span>
              <select
                value={apptBoutique}
                onChange={(e) => setApptBoutique(e.target.value)}
                className="px-3 py-2 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant text-[14px] focus:border-light-primary focus:outline-none"
              >
                {BOUTIQUES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                  預約日期
                </span>
                <input
                  type="date"
                  value={apptDate}
                  onChange={(e) => setApptDate(e.target.value)}
                  className="px-3 py-2 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant text-[14px] focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                  時段
                </span>
                <select
                  value={apptSlot}
                  onChange={(e) => setApptSlot(e.target.value)}
                  className="px-3 py-2 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant text-[14px] focus:border-light-primary focus:outline-none"
                >
                  <option value="11:30">11:30</option>
                  <option value="14:30">14:30</option>
                  <option value="16:00">16:00</option>
                  <option value="18:30">18:30</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                服務項目
              </span>
              <select
                value={apptService}
                onChange={(e) => setApptService(e.target.value)}
                className="px-3 py-2 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant text-[14px] focus:border-light-primary focus:outline-none"
              >
                <option value="2026 秋冬新品一對一鑑賞">2026 秋冬新品一對一鑑賞</option>
                <option value="經典皮件保養與清潔諮詢">經典皮件保養與清潔諮詢</option>
                <option value="個人化包款燙字 / 吊飾搭配">個人化包款燙字 / 吊飾搭配</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                指定欣賞包款或備註
              </span>
              <input
                type="text"
                value={apptNote}
                onChange={(e) => setApptNote(e.target.value)}
                placeholder="例如：Puzzle 小號暖沙色、Flamenco 手拿包"
                className="px-3 py-2 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant text-[14px] focus:border-light-primary focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-between pt-1">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-[2px] border border-light-primary text-light-primary font-label text-[12px] tracking-[0.6px] font-bold hover:bg-light-surface-container-low transition-colors cursor-pointer"
              >
                送出專櫃預約
              </button>
              {apptSaved && (
                <span className="text-[12px] text-light-primary font-medium">預約已登記</span>
              )}
            </div>
          </form>
        </div>

        {/* Right: Order History & Upcoming Appointments */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
                歷史訂單紀錄
              </h2>
              <span className="font-mono text-[12px] tabular-nums text-light-on-surface-variant">
                {orders.length} 筆訂單
              </span>
            </div>

            {orders.length > 0 ? (
              <div className="flex flex-col divide-y divide-light-outline-variant">
                {orders.map((order) => (
                  <div key={order.orderNumber} className="py-3.5 first:pt-0 last:pb-0 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-[13px]">
                        <span className="font-mono font-medium tabular-nums text-light-on-surface">
                          {order.orderNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-light-on-surface-variant">{order.createdAt}</span>
                      </div>
                      <span className="font-mono text-[14px] font-medium tabular-nums text-light-primary">
                        NT$ {order.total.toLocaleString('zh-TW')}
                      </span>
                    </div>
                    <p className="text-[12px] text-light-on-surface-variant">
                      {order.items.map((i) => `${i.name} (${i.colorName} × ${i.quantity})`).join('、')}
                    </p>
                    <p className="text-[12px] text-light-on-surface-variant">
                      配送：{order.addressOrBoutique}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-[13px] text-light-on-surface-variant">
                尚無線上購買紀錄，歡迎前往目錄選購精選作品。
              </div>
            )}
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <h2 className="font-headline text-[22px] font-semibold text-light-on-surface">
                專櫃預約明細
              </h2>
              <span className="font-mono text-[12px] tabular-nums text-light-on-surface-variant">
                {appointments.length} 筆預約
              </span>
            </div>

            {appointments.length > 0 ? (
              <div className="flex flex-col divide-y divide-light-outline-variant">
                {appointments.map((appt) => (
                  <div key={appt.id} className="py-3 first:pt-0 last:pb-0 flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="font-title text-[14px] font-bold text-light-on-surface">
                        {appt.service}
                      </span>
                      <span className="font-mono text-[12px] tabular-nums text-light-primary">
                        {appt.date} {appt.timeSlot}
                      </span>
                    </div>
                    <p className="text-[12px] text-light-on-surface-variant">
                      門市：{appt.boutique}
                      {appt.note ? ` · 備註：${appt.note}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-[13px] text-light-on-surface-variant">
                目前尚無專櫃預約，可於左側表單安排一對一精品鑑賞。
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
