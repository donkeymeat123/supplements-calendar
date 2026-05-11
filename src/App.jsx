import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
function Card({ className = "", children }) {
  return <div className={`bg-white border border-slate-200 ${className}`}>{children}</div>;
}

function CardContent({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

function Button({ className = "", children, variant, ...props }) {
  const variantStyle = variant === "outline"
    ? "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
    : "bg-slate-900 text-white hover:bg-slate-800";

  return (
    <button
      className={`px-4 py-2 font-medium transition ${variantStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Input({ className = "", ...props }) {
  return (
    <input
      className={`w-full border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-500 ${className}`}
      {...props}
    />
  );
}

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const initialSupplements = [
  {
    id: 1,
    name: "Vitamin D",
    time: "09:00",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    memo: "After breakfast",
  },
  {
    id: 2,
    name: "Omega-3",
    time: "20:00",
    days: ["Mon", "Wed", "Fri", "Sun"],
    memo: "After dinner",
  },
];

function Icon({ name, size = 20, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  const icons = {
    pill: (
      <svg {...common}>
        <path d="M10.5 20.5 20.5 10.5a5 5 0 0 0-7.1-7.1L3.5 13.4a5 5 0 0 0 7.1 7.1Z" />
        <path d="m8.5 8.5 7 7" />
      </svg>
    ),
    bell: (
      <svg {...common}>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M13.7 21a2 2 0 0 1-3.4 0" />
      </svg>
    ),
    plus: (
      <svg {...common}>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </svg>
    ),
    check: (
      <svg {...common}>
        <path d="M20 6 9 17l-5-5" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
    calendar: (
      <svg {...common}>
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M3 10h18" />
      </svg>
    ),
    trophy: (
      <svg {...common}>
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
        <path d="M5 5H3v3a4 4 0 0 0 4 4" />
        <path d="M19 5h2v3a4 4 0 0 1-4 4" />
      </svg>
    ),
    sparkles: (
      <svg {...common}>
        <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
        <path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z" />
        <path d="m5 14 .8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8L5 14Z" />
      </svg>
    ),
    alert: (
      <svg {...common}>
        <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
    ),
    clock: (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    trash: (
      <svg {...common}>
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2" />
        <path d="M19 6l-1 14H6L5 6" />
        <path d="M10 11v5" />
        <path d="M14 11v5" />
      </svg>
    ),
  };

  return icons[name] || icons.pill;
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = pad2(date.getMonth() + 1);
  const day = pad2(date.getDate());
  return `${year}-${month}-${day}`;
}

function todayKey() {
  return toDateKey(new Date());
}

function getDateFromKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getWeekdayName(date = new Date()) {
  return weekdays[(date.getDay() + 6) % 7];
}

function buildMonthDays(baseDate = new Date()) {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const total = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1);
  const leadingEmptySlots = (firstDayOfMonth.getDay() + 6) % 7;

  const blanks = Array.from({ length: leadingEmptySlots }, (_, i) => ({
    key: `blank-${year}-${month}-${i}`,
    day: null,
    weekday: null,
    isBlank: true,
  }));

  const days = Array.from({ length: total }, (_, i) => {
    const date = new Date(year, month, i + 1);
    return {
      day: i + 1,
      key: toDateKey(date),
      weekday: getWeekdayName(date),
      isBlank: false,
    };
  });

  return [...blanks, ...days];
}

function getScheduledSupplementsForDate(supplements, dateKey) {
  const weekday = getWeekdayName(getDateFromKey(dateKey));
  return supplements.filter((item) => item.days.includes(weekday));
}

function getRecommendation(healthConcern) {
  const text = healthConcern.toLowerCase();

  if (!text) return null;

  if (text.includes("joint") || text.includes("관절")) {
    return {
      title: "Joint Health",
      items: ["Glucosamine", "MSM", "Omega-3"],
      avoid: "Avoid overlapping high-dose anti-inflammatory supplements without professional advice.",
    };
  }

  if (text.includes("gut") || text.includes("장")) {
    return {
      title: "Gut Health",
      items: ["Probiotics", "Prebiotics", "Digestive enzymes"],
      avoid: "Check allergy risks and start with a low dose if your stomach is sensitive.",
    };
  }

  if (text.includes("rhinitis") || text.includes("비염")) {
    return {
      title: "Rhinitis / Immune Support",
      items: ["Vitamin C", "Quercetin", "Zinc"],
      avoid: "Do not replace prescribed medication with supplements.",
    };
  }

  return {
    title: "General Wellness",
    items: ["Multivitamin", "Vitamin D", "Omega-3"],
    avoid: "Check dosage overlap when taking multiple products together.",
  };
}

function calculateCompletionRate(totalScheduled, completed) {
  if (totalScheduled <= 0) return 0;
  return Math.round((completed / totalScheduled) * 100);
}

function runSmokeTests() {
  console.assert(weekdays.length === 7, "weekdays should contain seven days");
  console.assert(getWeekdayName(new Date(2026, 4, 11)) === "Mon", "2026-05-11 should be Monday");
  console.assert(buildMonthDays(new Date(2026, 4, 11)).filter((day) => !day.isBlank).length === 31, "May 2026 should have 31 real days");
  console.assert(buildMonthDays(new Date(2026, 4, 11)).filter((day) => day.isBlank).length === 4, "May 2026 should have four leading blanks because May 1 is Friday");
  console.assert(calculateCompletionRate(0, 0) === 0, "empty schedule completion rate should be 0");
  console.assert(calculateCompletionRate(4, 3) === 75, "3 of 4 should be 75% complete");
  console.assert(getRecommendation("joint pain").title === "Joint Health", "joint concern should return joint health recommendation");
  console.assert(getRecommendation("장 건강").title === "Gut Health", "Korean gut concern should return gut recommendation");
  console.assert(getDateFromKey("2026-05-11").getFullYear() === 2026, "date key should convert to date object");
  console.assert(toDateKey(new Date(2026, 4, 11)) === "2026-05-11", "date key should use local date, not UTC date");
  console.assert(buildMonthDays(new Date(2026, 4, 11))[14].key === "2026-05-11", "May 11 calendar cell should have May 11 key after leading blanks");
  console.assert(buildMonthDays(new Date(2026, 4, 11))[14].weekday === "Mon", "May 11 calendar cell should be Monday after leading blanks");
  console.assert(buildMonthDays(new Date(2026, 4, 11))[4].key === "2026-05-01", "May 1 should be placed under Friday");
  console.assert(getScheduledSupplementsForDate(initialSupplements, "2026-05-11").length === 2, "Monday should include both default supplements");
}

runSmokeTests();

export default function SupplementsCalendarApp() {
  const [supplements, setSupplements] = useState(initialSupplements);
  const [records, setRecords] = useState({});
  const [name, setName] = useState("");
  const [time, setTime] = useState("09:00");
  const [memo, setMemo] = useState("");
  const [selectedDays, setSelectedDays] = useState(["Mon", "Tue", "Wed", "Thu", "Fri"]);
  const [healthConcern, setHealthConcern] = useState("");
  const [selectedDate, setSelectedDate] = useState(todayKey());

  const today = todayKey();
  const todayWeekday = getWeekdayName();
  const selectedWeekday = getWeekdayName(getDateFromKey(selectedDate));
  const monthDays = buildMonthDays(getDateFromKey(selectedDate));

  const selectedDateSupplements = useMemo(
    () => getScheduledSupplementsForDate(supplements, selectedDate),
    [supplements, selectedDate]
  );

  const todaysSupplements = useMemo(
    () => getScheduledSupplementsForDate(supplements, today),
    [supplements, today]
  );

  const completedToday = todaysSupplements.filter((item) => records[`${today}-${item.id}`]).length;
  const completionRate = calculateCompletionRate(todaysSupplements.length, completedToday);
  const points = Object.values(records).filter(Boolean).length * 10;

  const selectedDateCompleted = selectedDateSupplements.filter((item) => records[`${selectedDate}-${item.id}`]).length;
  const selectedDateCompletionRate = calculateCompletionRate(selectedDateSupplements.length, selectedDateCompleted);

  const streak = useMemo(() => {
    let count = 0;

    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = toDateKey(date);
      const scheduled = getScheduledSupplementsForDate(supplements, key);

      if (scheduled.length === 0) continue;

      const done = scheduled.every((item) => records[`${key}-${item.id}`]);
      if (done) count += 1;
      else break;
    }

    return count;
  }, [records, supplements]);

  const addSupplement = () => {
    if (!name.trim() || selectedDays.length === 0) return;

    const newItem = {
      id: Date.now(),
      name: name.trim(),
      time,
      days: selectedDays,
      memo: memo.trim() || "No memo",
    };

    setSupplements([newItem, ...supplements]);
    setName("");
    setMemo("");
    setTime("09:00");
    setSelectedDays(["Mon", "Tue", "Wed", "Thu", "Fri"]);
  };

  const toggleRecord = (dateKey, id) => {
    const key = `${dateKey}-${id}`;
    setRecords((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleDay = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const deleteSupplement = (id) => {
    setSupplements((prev) => prev.filter((item) => item.id !== id));
    setRecords((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((key) => {
        if (key.endsWith(`-${id}`)) delete next[key];
      });
      return next;
    });
  };

  const recommendation = useMemo(() => getRecommendation(healthConcern), [healthConcern]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-900">
      <div className="mx-auto max-w-6xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-white p-6 shadow-sm"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                <Icon name="pill" size={16} /> Supplements Calendar
              </div>
              <h1 className="text-3xl font-bold tracking-tight md:text-5xl">Never forget your supplements again.</h1>
              <p className="mt-3 max-w-2xl text-slate-600">
                Register your supplements, get reliable reminders, and track whether you already took them today.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <Card className="rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-2xl font-bold">{completionRate}%</p>
                  <p className="text-xs text-slate-500">Today</p>
                </CardContent>
              </Card>
              <Card className="rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-2xl font-bold">{streak}</p>
                  <p className="text-xs text-slate-500">Streak</p>
                </CardContent>
              </Card>
              <Card className="rounded-2xl">
                <CardContent className="p-4">
                  <p className="text-2xl font-bold">{points}</p>
                  <p className="text-xs text-slate-500">Points</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="rounded-3xl shadow-sm lg:col-span-2">
            <CardContent className="p-6">
              <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Selected Date Schedule</h2>
                  <p className="text-sm text-slate-500">
                    {selectedDate} · {selectedWeekday} · {selectedDateCompletionRate}% complete
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="rounded-2xl" onClick={() => setSelectedDate(today)}>
                    Today
                  </Button>
                  <Icon name="bell" className="mt-2 text-slate-500" />
                </div>
              </div>

              <div className="space-y-3">
                {selectedDateSupplements.length === 0 && (
                  <div className="rounded-2xl bg-slate-100 p-5 text-slate-600">
                    No supplements scheduled for this date.
                  </div>
                )}

                {selectedDateSupplements.map((item) => {
                  const done = records[`${selectedDate}-${item.id}`];

                  return (
                    <motion.div
                      key={`${selectedDate}-${item.id}`}
                      layout
                      className={`flex flex-col gap-3 rounded-2xl border p-4 md:flex-row md:items-center md:justify-between ${done ? "bg-slate-100" : "bg-white"}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="rounded-2xl bg-slate-100 p-3">
                          <Icon name="pill" size={22} />
                        </div>
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <div className="mt-1 flex flex-wrap gap-2 text-sm text-slate-500">
                            <span className="inline-flex items-center gap-1">
                              <Icon name="clock" size={14} /> {item.time}
                            </span>
                            <span>{item.memo}</span>
                          </div>
                        </div>
                      </div>

                      <Button onClick={() => toggleRecord(selectedDate, item.id)} className="rounded-2xl">
                        <span className="mr-2 inline-flex"><Icon name="check" size={18} /></span>
                        {done ? "Taken" : "Mark as taken"}
                      </Button>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-sm">
            <CardContent className="p-6">
              <div className="mb-4 flex items-center gap-2">
                <Icon name="plus" size={22} />
                <h2 className="text-2xl font-bold">Add Supplement</h2>
              </div>

              <div className="space-y-3">
                <Input
                  placeholder="Supplement name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-2xl"
                />
                <Input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="rounded-2xl"
                />
                <Input
                  placeholder="Memo, e.g. after breakfast"
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  className="rounded-2xl"
                />

                <div className="grid grid-cols-7 gap-1">
                  {weekdays.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`rounded-xl px-2 py-2 text-xs font-medium ${selectedDays.includes(day) ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"}`}
                    >
                      {day}
                    </button>
                  ))}
                </div>

                <Button onClick={addSupplement} className="w-full rounded-2xl" disabled={!name.trim() || selectedDays.length === 0}>
                  Add to Calendar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="rounded-3xl shadow-sm">
            <CardContent className="p-6">
              <div className="mb-4 flex items-center gap-2">
                <Icon name="sparkles" size={22} />
                <h2 className="text-2xl font-bold">AI Suggestion</h2>
              </div>

              <Input
                placeholder="Enter concern: gut health, joint pain, rhinitis..."
                value={healthConcern}
                onChange={(e) => setHealthConcern(e.target.value)}
                className="mb-4 rounded-2xl"
              />

              {recommendation ? (
                <div className="space-y-3 rounded-2xl bg-slate-100 p-4">
                  <h3 className="font-semibold">{recommendation.title}</h3>
                  <ul className="list-inside list-disc text-sm text-slate-700">
                    {recommendation.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="flex gap-2 rounded-xl bg-white p-3 text-sm text-slate-600">
                    <span className="shrink-0"><Icon name="alert" size={18} /></span>
                    <p>{recommendation.avoid}</p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  This prototype provides simple rule-based suggestions. Real medical recommendations require expert review.
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-sm lg:col-span-2">
            <CardContent className="p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Icon name="calendar" size={22} />
                  <h2 className="text-2xl font-bold">Monthly Calendar</h2>
                </div>
                <p className="text-sm text-slate-500">Click a date to edit its taken records.</p>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {weekdays.map((day) => (
                  <div key={day} className="text-center text-xs font-semibold text-slate-500">{day}</div>
                ))}

                {monthDays.map((day) => {
                  if (day.isBlank) {
                    return <div key={day.key} className="min-h-16 rounded-2xl border border-transparent p-2" />;
                  }

                  const scheduled = supplements.filter((item) => item.days.includes(day.weekday));
                  const doneCount = scheduled.filter((item) => records[`${day.key}-${item.id}`]).length;
                  const complete = scheduled.length > 0 && doneCount === scheduled.length;
                  const isSelected = day.key === selectedDate;
                  const isToday = day.key === today;

                  return (
                    <button
                      key={day.key}
                      type="button"
                      onClick={() => setSelectedDate(day.key)}
                      className={`min-h-16 rounded-2xl border p-2 text-left text-sm transition hover:scale-[1.02] ${complete ? "bg-slate-900 text-white" : "bg-white"} ${isSelected ? "ring-2 ring-slate-900 ring-offset-2" : ""}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">{day.day}</span>
                        {isToday && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">Today</span>}
                      </div>
                      <div className="mt-2 text-xs opacity-70">{doneCount}/{scheduled.length}</div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-3xl shadow-sm">
          <CardContent className="p-6">
            <div className="mb-4 flex items-center gap-2">
              <Icon name="trophy" size={22} />
              <h2 className="text-2xl font-bold">Registered Supplements</h2>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {supplements.map((item) => (
                <div key={item.id} className="rounded-2xl border bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="mt-1 text-sm text-slate-500">{item.time} · {item.days.join(", ")}</p>
                      <p className="mt-1 text-sm text-slate-500">{item.memo}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteSupplement(item.id)}
                      className="rounded-xl bg-slate-100 p-2 text-slate-500 hover:bg-slate-200"
                      aria-label={`Delete ${item.name}`}
                    >
                      <Icon name="trash" size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="rounded-3xl bg-slate-900 p-5 text-sm text-slate-300">
          <p className="font-semibold text-white">Core Principle</p>
          <p className="mt-1">
            Notifications are used only for supplement reminders. Ads should never be included in notifications because notification reliability is the core value of the app.
          </p>
        </div>
      </div>
    </div>
  );
}
