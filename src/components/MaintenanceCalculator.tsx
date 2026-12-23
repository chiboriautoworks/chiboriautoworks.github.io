import { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowRight,
  BookmarkCheck,
  CalendarDays,
  Disc3,
  Droplets,
  ExternalLink,
  Gauge,
  MessageSquareText,
  Save,
  Wind,
} from 'lucide-react';
import {
  loadGarageProfile,
  saveGarageProfile,
  signInWithGoogle,
} from '../lib/firebase';
import { MotorsportRule } from './MotorsportRule';

interface MaintenanceCalculatorProps {
  user: User | null;
  onBookAhead: () => void;
}

function addMonthsToNow(monthsToAdd: number): string {
  const date = new Date();
  date.setMonth(date.getMonth() + Math.max(0, Math.round(monthsToAdd)));
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function MaintenanceCalculator({
  user,
  onBookAhead,
}: MaintenanceCalculatorProps) {
  const [vehicleLabel, setVehicleLabel] = useState('');
  const [odometerInput, setOdometerInput] = useState('62400');
  const [monthlyMiles, setMonthlyMiles] = useState(1000);
  const [milesSinceOil, setMilesSinceOil] = useState(3200);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [authFallback, setAuthFallback] = useState<{
    message: string;
    url: string;
  } | null>(null);

  // Hydrate saved My Garage profile only when authenticated
  useEffect(() => {
    let cancelled = false;
    if (!user) return;
    loadGarageProfile(user)
      .then((profile) => {
        if (cancelled || !profile) return;
        setVehicleLabel(profile.vehicleLabel);
        setOdometerInput(String(profile.odometer));
        setMonthlyMiles(profile.monthlyMiles);
        setMilesSinceOil(profile.milesSinceOil);
      })
      .catch(() => {
        // Handled cleanly in firebase.ts structured error logger
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  const schedule = useMemo(() => {
    const odo = Math.max(0, Number(odometerInput.replace(/\D/g, '')) || 0);
    const safeMonthly = Math.max(200, monthlyMiles);

    // Next 5,000-mile Oil Change
    const oilMilesLeft = Math.max(0, 5000 - milesSinceOil);
    const oilTargetOdo = odo + oilMilesLeft;
    const oilMonthsAway = oilMilesLeft / safeMonthly;
    const oilDate = oilMilesLeft === 0 ? 'Due Now' : addMonthsToNow(oilMonthsAway);

    // Next 15,000-mile Cabin & Engine Air Filter interval
    const nextFilterOdo = Math.max(odo + 500, Math.ceil((odo + 1) / 15000) * 15000);
    const filterMilesLeft = Math.max(0, nextFilterOdo - odo);
    const filterMonthsAway = filterMilesLeft / safeMonthly;
    const filterDate = addMonthsToNow(filterMonthsAway);

    // Next Brake & Suspension Inspection (every 15,000 miles or ~12 months)
    const nextBrakeOdo = Math.max(odo + 1000, Math.ceil((odo + 2500) / 15000) * 15000);
    const brakeMilesLeft = Math.max(0, nextBrakeOdo - odo);
    const brakeMonthsAway = Math.min(12, brakeMilesLeft / safeMonthly);
    const brakeDate = addMonthsToNow(brakeMonthsAway);

    const reminderBody = [
      'My Garage Maintenance Reminder — Chibori Auto Works (224) 634-4206',
      vehicleLabel.trim() ? `Vehicle: ${vehicleLabel.trim()}` : '',
      `Current Odometer: ${odo.toLocaleString()} mi (${safeMonthly.toLocaleString()} mi/mo)`,
      `• Next 5,000-mi Oil Change: ${oilTargetOdo.toLocaleString()} mi (${oilDate}) — $75 flat labor`,
      `• Next 15,000-mi Cabin/Engine Filter: ${nextFilterOdo.toLocaleString()} mi (${filterDate}) — $35 ($25 bundled)`,
      `• Next Brake Inspection: ${nextBrakeOdo.toLocaleString()} mi (${brakeDate}) — $110 inspection, $210/axle, or $400 all-4 limited-time`,
      'Open Sat & Sun 9–5 in NW Chicagoland!',
    ]
      .filter(Boolean)
      .join('\n');

    return {
      odo,
      oilMilesLeft,
      oilTargetOdo,
      oilDate,
      nextFilterOdo,
      filterMilesLeft,
      filterDate,
      nextBrakeOdo,
      brakeMilesLeft,
      brakeDate,
      smsReminderHref: `sms:?&body=${encodeURIComponent(reminderBody)}`,
    };
  }, [vehicleLabel, odometerInput, monthlyMiles, milesSinceOil]);

  const handleSaveGarage = async () => {
    setSaving(true);
    setAuthFallback(null);
    try {
      let activeUser = user;
      if (!activeUser) {
        const res = await signInWithGoogle();
        if (!res.user) {
          if (res.needsExternalWindow && res.errorMessage) {
            setAuthFallback({
              message: res.errorMessage,
              url: res.standaloneUrl,
            });
          }
          return;
        }
        activeUser = res.user;
      }

      await saveGarageProfile(activeUser, {
        vehicleLabel: vehicleLabel.trim() || 'My Vehicle',
        odometer: schedule.odo,
        monthlyMiles,
        milesSinceOil,
      });
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      id="my-garage"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-12 text-slate-900 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <MotorsportRule />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C69D4]">
              &ldquo;My Garage&rdquo; Next-Service Calculator
            </span>
          </div>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl">
            Know Your Exact Next Oil, Filter &amp; Brake Dates in Seconds.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Enter your current odometer and monthly driving miles to project
            your next 5,000-mile oil service, 15,000-mile cabin filter, and
            brake inspection dates—save your vehicle profile, text yourself a
            reminder, or book ahead.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="rounded-3xl border border-slate-200/90 bg-[#F8FAFC] p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 text-sm font-bold text-slate-950">
                <Gauge className="h-5 w-5 text-[#1C69D4]" />
                <span>Your Driving Profile</span>
              </div>
              {user && (
                <span className="rounded-full bg-[#10B981]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#059669]">
                  Synced
                </span>
              )}
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <label
                  htmlFor="garage-vehicle-label"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                >
                  Vehicle Name (Optional)
                </label>
                <input
                  id="garage-vehicle-label"
                  type="text"
                  maxLength={120}
                  value={vehicleLabel}
                  onChange={(e) => setVehicleLabel(e.target.value)}
                  placeholder="e.g. 2021 BMW 540i"
                  className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-950 placeholder:text-slate-400 focus:border-[#1C69D4] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="garage-odometer"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600"
                >
                  Current Odometer Reading (Miles)
                </label>
                <input
                  id="garage-odometer"
                  type="text"
                  inputMode="numeric"
                  value={odometerInput}
                  onChange={(e) =>
                    setOdometerInput(e.target.value.replace(/\D/g, '').slice(0, 7))
                  }
                  placeholder="62400"
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 font-display text-lg font-bold text-slate-950 tabular-nums focus:border-[#1C69D4] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Average Monthly Miles</span>
                  <span className="rounded-full bg-[#1C69D4]/10 px-2.5 py-0.5 font-bold text-[#1C69D4] tabular-nums">
                    {monthlyMiles.toLocaleString()} mi / mo
                  </span>
                </div>
                <input
                  id="garage-monthly-miles"
                  type="range"
                  min={300}
                  max={2500}
                  step={100}
                  value={monthlyMiles}
                  onChange={(e) => setMonthlyMiles(Number(e.target.value))}
                  className="chibori-slider mt-3 w-full bg-slate-200"
                />
                <div className="mt-1.5 flex justify-between text-[11px] text-slate-500">
                  <span>300 mi (WFH)</span>
                  <span>1,000 mi (Avg)</span>
                  <span>2,500 mi (Commuter)</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Miles Driven Since Last Oil Change</span>
                  <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 font-bold text-slate-800 tabular-nums">
                    {milesSinceOil.toLocaleString()} mi
                  </span>
                </div>
                <input
                  id="garage-miles-since-oil"
                  type="range"
                  min={0}
                  max={5000}
                  step={200}
                  value={milesSinceOil}
                  onChange={(e) => setMilesSinceOil(Number(e.target.value))}
                  className="chibori-slider mt-3 w-full bg-slate-200"
                />
                <div className="mt-1.5 flex justify-between text-[11px] text-slate-500">
                  <span>Just Changed (0)</span>
                  <span>5,000 mi (Due Now)</span>
                </div>
              </div>

              {/* Save My Garage Button */}
              <div className="pt-1">
                <button
                  type="button"
                  id="garage-save-profile-btn"
                  disabled={saving}
                  onClick={handleSaveGarage}
                  className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-900 shadow-xs transition-colors hover:border-[#1C69D4] hover:text-[#1C69D4] disabled:opacity-60"
                >
                  {savedNotice ? (
                    <>
                      <BookmarkCheck className="h-4 w-4 text-[#10B981]" />
                      <span className="text-[#059669]">Saved to Your Garage!</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      <span>
                        {saving
                          ? 'Saving...'
                          : user
                            ? 'Save My Garage Profile'
                            : 'Save Profile (Sign in with Google)'}
                      </span>
                    </>
                  )}
                </button>

                {authFallback && (
                  <div className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                    <p>{authFallback.message}</p>
                    <a
                      href={authFallback.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 font-bold text-[#1C69D4] hover:underline"
                    >
                      <span>Open in Browser to Sign In</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Projected Service Timeline */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-3">
              {/* 5,000-mi Oil Change */}
              <div className="apple-light-card flex flex-col justify-between rounded-3xl p-5">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1C69D4]/10 text-[#1C69D4]">
                    <Droplets className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                    5,000-Mi Oil Change
                  </p>
                  <p className="font-display mt-1 text-2xl font-extrabold text-slate-950">
                    {schedule.oilDate}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#1C69D4] tabular-nums">
                    At {schedule.oilTargetOdo.toLocaleString()} mi
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600 tabular-nums">
                  {schedule.oilMilesLeft === 0
                    ? 'Ready for driveway service now'
                    : `In ~${schedule.oilMilesLeft.toLocaleString()} miles`}
                </p>
              </div>

              {/* 15,000-mi Cabin / Air Filter */}
              <div className="apple-light-card flex flex-col justify-between rounded-3xl p-5">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0EA5E9]/12 text-[#0284C7]">
                    <Wind className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                    15,000-Mi Cabin Filter
                  </p>
                  <p className="font-display mt-1 text-2xl font-extrabold text-slate-950">
                    {schedule.filterDate}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#0284C7] tabular-nums">
                    At {schedule.nextFilterOdo.toLocaleString()} mi
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600 tabular-nums">
                  In ~{schedule.filterMilesLeft.toLocaleString()} miles · $25
                  bundled
                </p>
              </div>

              {/* Brake Inspection */}
              <div className="apple-light-card flex flex-col justify-between rounded-3xl p-5">
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E11D48]/10 text-[#E11D48]">
                    <Disc3 className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-500">
                    Brake Inspection
                  </p>
                  <p className="font-display mt-1 text-2xl font-extrabold text-slate-950">
                    {schedule.brakeDate}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#E11D48] tabular-nums">
                    At {schedule.nextBrakeOdo.toLocaleString()} mi
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
                  Pad life, rotor thickness &amp; slide-pin check
                </p>
              </div>
            </div>

            {/* Action Strip */}
            <div className="flex flex-col items-stretch justify-between gap-3 rounded-3xl bg-[#070B14] p-5 text-white sm:flex-row sm:items-center sm:p-6">
              <div className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 shrink-0 text-[#0EA5E9]" />
                <p className="text-sm font-medium text-slate-200">
                  Stay ahead of Chicago weather &amp; road salt—save your dates
                  or lock a weekend slot.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  id="garage-book-ahead-btn"
                  onClick={onBookAhead}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#1C69D4] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>Book Ahead</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href={schedule.smsReminderHref}
                  id="garage-text-reminder-btn"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/[0.12]"
                >
                  <MessageSquareText className="h-3.5 w-3.5 text-[#34D399]" />
                  <span>Text Myself Reminder</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
