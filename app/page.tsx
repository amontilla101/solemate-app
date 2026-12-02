/*
========================================================
  © 2026-2027 Alexa Montilla
  Website Coding Project

  Please do not copy, steal, modify, or redistribute
  this code without permission.

  If you use or share any part of this code,
  please give proper credit to Alexa Montilla
  and keep this copyright notice.

  Please do not claim this work as your own.
  LinkedIn: www.linkedin.com/in/alexa-montilla
========================================================
*/

//Self Gemini AI & learn feature only

// "use client" tells Next.js this component runs interactively in the browser
// so we can use React hooks like useState and handle button clicks/form inputs.
"use client";

import { useState } from "react";

// ============================================================================
// 1. TYPESCRIPT DATA BLUEPRINTS (Interfaces / Types)
// ============================================================================

// Defines the exact fields every shoe repair ticket must have.
type RepairOrder = {
  id: string; // e.g., "INV-101"
  customerName: string; // customer name
  phone: string; // customer phone number
  shoeDetails: string; //infomation about customer shoes 
  repairType: string; // type of repair 
  cost: string; //cost determine by owner 
  paidStatus: "Paid" | "Unpaid"; // Tracks whether customer paid upfront or at pickup
  pickupDate: string; // YYYY-MM-DD format so we can group by month
  daysSinceReady?: number; // Optional counter for how long ready shoes have waited
  status: "In Progress" | "Ready" | "Picked Up"; // Current stage of the repair
};

// Defines the structure for shop material/supply purchases.
type ExpenseItem = {
  id: string;
  material: string;
  cost: string;
  neededByDate: string;
};

// Restricts the active sidebar tab to one of our five exact views.
type TabKey =
  | "intake"
  | "invoices"
  | "customers"
  | "expenses"
  | "settings";

export default function SoleMateApp() {
  // ==========================================================================
  // 2. NAVIGATION, BRANCH & SETTINGS STATE
  // ==========================================================================

  // Controls which page view is currently displayed on the right side of the screen.
  const [activeTab, setActiveTab] = useState<TabKey>("intake");

  // Stores the list of store locations; defaults to the Bronx Main Branch.
  const [branches, setBranches] = useState<string[]>([
    "Main Branch (Bronx)",
  ]);
  // Tracks whichever branch is currently selected in the sidebar dropdown.
  const [currentBranch, setCurrentBranch] = useState("Main Branch (Bronx)");
  // Holds text typed into the "Add Branch" input inside Settings.
  const [newBranchName, setNewBranchName] = useState("");

  // Settings page states for owner profile, accessibility text size, theme, and auth preview.
  const [ownerName, setOwnerName] = useState("Carlos & Elena");
  const [ownerEmail, setOwnerEmail] = useState("bronxshoerepair@solemate.com");
  const [textSize, setTextSize] = useState<"normal" | "large" | "xlarge">("large");
  const [nightMode, setNightMode] = useState(false);
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  // Temporary feedback message shown in a green banner at the top of the workspace.
  const [alertMessage, setAlertMessage] = useState("");

  // ==========================================================================
  // 3. REPAIR ORDERS STATE (Shared across Intake, Invoices & Customer Info)
  // ==========================================================================

  // Pre-populated with sample orders across different statuses and months
  // so every sidebar tab shows realistic data right away.
  const [orders, setOrders] = useState<RepairOrder[]>([
    {
      id: "INV-101",
      customerName: "Maria Rodriguez",
      phone: "(718) 555-0192",
      shoeDetails: "Black Leather Ankle Boots",
      repairType: "Full Resole & Heel",
      cost: "45.00",
      paidStatus: "Unpaid",
      pickupDate: "2026-11-29",
      status: "In Progress",
    },
    {
      id: "INV-102",
      customerName: "Devon Brooks",
      phone: "(347) 555-0188",
      shoeDetails: "Brown Suede Loafers",
      repairType: "Suede Cleaning & Sole Guard",
      cost: "38.00",
      paidStatus: "Unpaid",
      pickupDate: "2026-11-15",
      daysSinceReady: 14,
      status: "Ready",
    },
    {
      id: "INV-103",
      customerName: "Rosa Morales",
      phone: "(718) 555-0133",
      shoeDetails: "Red Patent Heels",
      repairType: "Heel Tip Replacement",
      cost: "22.00",
      paidStatus: "Paid",
      pickupDate: "2026-11-22",
      daysSinceReady: 7,
      status: "Ready",
    },
    {
      id: "INV-098",
      customerName: "James Holloway",
      phone: "(917) 555-0174",
      shoeDetails: "Timberland Work Boots",
      repairType: "Stitching & Waterproofing",
      cost: "50.00",
      paidStatus: "Paid",
      pickupDate: "2026-10-18",
      status: "Picked Up",
    },
    {
      id: "INV-095",
      customerName: "Sofia Alvarez",
      phone: "(718) 555-0119",
      shoeDetails: "White Leather Sneakers",
      repairType: "Deep Clean & Reglue",
      cost: "30.00",
      paidStatus: "Paid",
      pickupDate: "2026-09-24",
      status: "Picked Up",
    },
  ]);

  // Controlled form inputs for the "New Shoe Drop-Off" form.
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [shoeDetails, setShoeDetails] = useState("");
  const [repairType, setRepairType] = useState("");
  const [cost, setCost] = useState("");
  const [paidStatus, setPaidStatus] = useState<"Paid" | "Unpaid">("Unpaid");
  const [pickupDate, setPickupDate] = useState("");

  // ==========================================================================
  // 4. PURCHASES & EXPENSES STATE
  // ==========================================================================

  // Holds materials the shop needs to buy, their cost, and target restock date.
  const [expenses, setExpenses] = useState<ExpenseItem[]>([
    {
      id: "EXP-1",
      material: "Vibram Rubber Soles (10 Pairs)",
      cost: "115.00",
      neededByDate: "2026-12-03",
    },
    {
      id: "EXP-2",
      material: "Barge All-Purpose Cement Glue",
      cost: "34.50",
      neededByDate: "2026-12-05",
    },
  ]);

  // Controlled form inputs for adding a new expense item.
  const [materialName, setMaterialName] = useState("");
  const [materialCost, setMaterialCost] = useState("");
  const [materialDate, setMaterialDate] = useState("");

  // ==========================================================================
  // 5. EVENT HANDLER FUNCTIONS
  // ==========================================================================

  /**
   * triggerAlert: Displays a green notification banner and automatically
   * hides it after 5 seconds so the screen stays uncluttered.
   */
  const triggerAlert = (msg: string) => {
    setAlertMessage(msg);
    setTimeout(() => setAlertMessage(""), 5000);
  };

  /**
   * handleAddOrder: Runs when the owner submits a new shoe drop-off.
   * Creates a new RepairOrder, places it at the top of the list,
   * triggers a confirmation alert, and clears all form boxes.
   */
  const handleAddOrder = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents full browser page refresh
    if (!customerName || !phone || !shoeDetails) return;

    const newOrder: RepairOrder = {
      id: `INV-${104 + orders.length}`,
      customerName,
      phone,
      shoeDetails,
      repairType: repairType || "General Repair",
      cost: cost || "0.00",
      paidStatus,
      pickupDate: pickupDate || "2026-11-29",
      status: "In Progress",
    };

    setOrders([newOrder, ...orders]);
    triggerAlert(
      `✅ ${newOrder.id} saved! Digital receipt texted to ${phone}.`
    );

    // Clear inputs for next customer
    setCustomerName("");
    setPhone("");
    setShoeDetails("");
    setRepairType("");
    setCost("");
    setPaidStatus("Unpaid");
    setPickupDate("");
  };

  /**
   * handleMarkReady: Updates an order from "In Progress" to "Ready",
   * starts the daysSinceReady counter at 0, and simulates sending an SMS.
   */
  const handleMarkReady = (id: string, name: string, customerPhone: string) => {
    setOrders(
      orders.map((o) =>
        o.id === id ? { ...o, status: "Ready", daysSinceReady: 0 } : o
      )
    );
    triggerAlert(`📲 Pickup SMS sent to ${name} (${customerPhone})!`);
  };

  /**
   * handleMarkPickedUp: Marks an order as "Picked Up" and "Paid",
   * which removes it from Active Invoices and moves it into past history.
   */
  const handleMarkPickedUp = (id: string) => {
    setOrders(
      orders.map((o) =>
        o.id === id ? { ...o, status: "Picked Up", paidStatus: "Paid" } : o
      )
    );
    triggerAlert(`🎉 Order ${id} marked as Picked Up!`);
  };

  /**
   * handleTogglePaid: Lets the owner click a payment badge inside Active Invoices
   * to quickly flip an order between "Paid" and "Unpaid".
   */
  const handleTogglePaid = (id: string) => {
    setOrders(
      orders.map((o) =>
        o.id === id
          ? { ...o, paidStatus: o.paidStatus === "Paid" ? "Unpaid" : "Paid" }
          : o
      )
    );
  };

  /**
   * handleAddExpense: Adds a new material purchase to the Purchases & Expenses list
   * and formats the cost to two decimal places.
   */
  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!materialName || !materialCost || !materialDate) return;

    const newExp: ExpenseItem = {
      id: `EXP-${expenses.length + 1}`,
      material: materialName,
      cost: parseFloat(materialCost).toFixed(2),
      neededByDate: materialDate,
    };

    setExpenses([newExp, ...expenses]);
    triggerAlert(`🧾 Added "${newExp.material}" to Purchases & Expenses.`);
    setMaterialName("");
    setMaterialCost("");
    setMaterialDate("");
  };

  /**
   * handleAddBranch: Adds a new store branch inside Settings and immediately
   * switches the active sidebar branch selector to that new location.
   */
  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBranchName.trim()) return;
    setBranches([...branches, newBranchName.trim()]);
    setCurrentBranch(newBranchName.trim());
    triggerAlert(`🏪 New branch "${newBranchName.trim()}" added!`);
    setNewBranchName("");
  };

  // ==========================================================================
  // 6. COMPUTED DATA HELPERS
  // ==========================================================================

  /**
   * groupedCustomerHistory: Organizes all orders by Month for the "Customer Info" tab.
   * How it works:
   * - If an order is NOT yet picked up ("In Progress" or "Ready"), it prefixes the
   *   month heading with "Present -" (e.g., "Present - November 2026").
   * - If an order WAS already picked up, it groups it under its regular Month/Year
   *   (e.g., "October 2026").
   */
  const groupedCustomerHistory = orders.reduce<Record<string, RepairOrder[]>>(
    (groups, order) => {
      let label = "";
      if (order.status !== "Picked Up") {
        const dateObj = new Date(order.pickupDate + "T00:00:00");
        const monthYear = isNaN(dateObj.getTime())
          ? "Current"
          : dateObj.toLocaleString("en-US", { month: "long", year: "numeric" });
        label = `Present - ${monthYear}`;
      } else {
        const dateObj = new Date(order.pickupDate + "T00:00:00");
        label = isNaN(dateObj.getTime())
          ? "Past Pick-Ups"
          : dateObj.toLocaleString("en-US", { month: "long", year: "numeric" });
      }

      if (!groups[label]) groups[label] = [];
      groups[label].push(order);
      return groups;
    },
    {}
  );

  // Filters only orders that have NOT been picked up yet (used in Active Invoices & Queue).
  const activeInvoices = orders.filter((o) => o.status !== "Picked Up");

  // Maps the owner's Settings text size choice to Tailwind font-size classes.
  const textScaleClass =
    textSize === "xlarge"
      ? "text-xl"
      : textSize === "large"
      ? "text-lg"
      : "text-base";

  // ==========================================================================
  // 7. LOGGED-OUT SCREEN STATE
  // ==========================================================================
  if (isLoggedOut) {
    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center bg-[#191970] p-6 text-white"
        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
      >
        <h1
          className="text-5xl font-bold tracking-wide"
          style={{ fontFamily: "var(--font-neuton), serif" }}
        >
          SoleMate
        </h1>
        <p className="mt-2 text-[#959595]">You have been logged out.</p>
        <button
          onClick={() => setIsLoggedOut(false)}
          className="mt-6 rounded-xl bg-white px-8 py-3 text-lg font-bold text-[#191970] hover:bg-stone-200"
        >
          Log Back In
        </button>
      </div>
    );
  }

  // ==========================================================================
  // 8. MAIN APPLICATION LAYOUT (Fixed Sidebar + Dynamic Right Workspace)
  // ==========================================================================
  return (
    <div
      className={`flex min-h-screen ${
        nightMode ? "bg-stone-950 text-stone-100" : "bg-stone-100 text-stone-900"
      } ${textScaleClass}`}
      style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
    >
      {/* LEFT SIDEBAR: Midnight Blue (#191970) background with #959595 text */}
      <aside className="flex w-72 shrink-0 flex-col justify-between bg-[#191970] p-6 text-[#959595]">
        <div>
          {/* SoleMate Brand Header (Uses Neuton font for title) */}
          <div className="flex items-center gap-3 pb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-2xl text-white">
              👞
            </div>
            <div>
              <h1
                className="text-3xl font-bold leading-none text-white"
                style={{ fontFamily: "var(--font-neuton), serif" }}
              >
                SoleMate
              </h1>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-[#959595]">
                Shoe Repair Assistant
              </p>
            </div>
          </div>

          {/* Branch Switcher Card */}
          <div className="mb-8 rounded-xl bg-white/5 p-3.5">
            <label className="block text-xs font-medium text-[#959595]">
              Your branch
            </label>
            <select
              value={currentBranch}
              onChange={(e) => setCurrentBranch(e.target.value)}
              className="mt-1 w-full bg-transparent text-sm font-semibold text-white focus:outline-none"
            >
              {branches.map((branch) => (
                <option
                  key={branch}
                  value={branch}
                  className="bg-[#191970] text-white"
                >
                  {branch}
                </option>
              ))}
            </select>
          </div>

          {/* Primary Navigation Links */}
          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab("intake")}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-base font-medium transition ${
                activeTab === "intake"
                  ? "bg-white/15 font-semibold text-white"
                  : "text-[#959595] hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>🛠️</span>
              <span>Drop-Off & Repairs</span>
            </button>

            <button
              onClick={() => setActiveTab("invoices")}
              className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium transition ${
                activeTab === "invoices"
                  ? "bg-white/15 font-semibold text-white"
                  : "text-[#959595] hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3">
                <span>🧾</span>
                <span>Active Invoices</span>
              </span>
              {/* Live badge showing count of uncollected customer orders */}
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold text-white">
                {activeInvoices.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("customers")}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-base font-medium transition ${
                activeTab === "customers"
                  ? "bg-white/15 font-semibold text-white"
                  : "text-[#959595] hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>👥</span>
              <span>Customer Info</span>
            </button>

            <button
              onClick={() => setActiveTab("expenses")}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-base font-medium transition ${
                activeTab === "expenses"
                  ? "bg-white/15 font-semibold text-white"
                  : "text-[#959595] hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>📦</span>
              <span>Purchases & Expenses</span>
            </button>
          </nav>
        </div>

        {/* Bottom Settings Button */}
        <div className="border-t border-white/10 pt-4">
          <button
            onClick={() => setActiveTab("settings")}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-base font-medium transition ${
              activeTab === "settings"
                ? "bg-white/15 font-semibold text-white"
                : "text-[#959595] hover:bg-white/10 hover:text-white"
            }`}
          >
            <span>⚙️</span>
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* RIGHT WORKSPACE: Renders whichever tab is currently selected */}
      <main className="flex-1 p-8">
        <div className="mx-auto max-w-6xl space-y-6">
          {/* Global Confirmation Banner */}
          {alertMessage && (
            <div className="rounded-xl border border-emerald-500 bg-emerald-50 px-5 py-3.5 font-semibold text-emerald-900 shadow-sm">
              {alertMessage}
            </div>
          )}

          {/* TAB 1: DROP-OFF & REPAIRS */}
          {activeTab === "intake" && (
            <>
              <header>
                <h2
                  className="text-4xl font-bold"
                  style={{ fontFamily: "var(--font-neuton), serif" }}
                >
                  Drop-Off & Repairs
                </h2>
                <p className="text-stone-500">
                  Log new customer shoes and send instant pickup alerts for{" "}
                  <strong>{currentBranch}</strong>
                </p>
              </header>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left Column: Intake Form */}
                <section
                  className={`rounded-2xl p-6 shadow-sm lg:col-span-5 ${
                    nightMode ? "bg-stone-900" : "bg-white"
                  }`}
                >
                  <h3
                    className="mb-4 text-2xl font-bold"
                    style={{ fontFamily: "var(--font-neuton), serif" }}
                  >
                    New Shoe Drop-Off
                  </h3>
                  <form onSubmit={handleAddOrder} className="space-y-4">
                    <div>
                      <label className="block font-semibold">
                        Customer Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Carlos Mendez"
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3 focus:border-[#191970] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold">
                        Phone Number (for SMS) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. (718) 555-0144"
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3 focus:border-[#191970] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold">
                        Shoe Type / Color *
                      </label>
                      <input
                        type="text"
                        required
                        value={shoeDetails}
                        onChange={(e) => setShoeDetails(e.target.value)}
                        placeholder="e.g. Brown Timberland Boots"
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3 focus:border-[#191970] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold">
                        Repair Needed
                      </label>
                      <input
                        type="text"
                        value={repairType}
                        onChange={(e) => setRepairType(e.target.value)}
                        placeholder="e.g. New rubber heels + polish"
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3 focus:border-[#191970] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold">Cost ($)</label>
                        <input
                          type="number"
                          step="0.01"
                          value={cost}
                          onChange={(e) => setCost(e.target.value)}
                          placeholder="35.00"
                          className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3 focus:border-[#191970] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold">
                          Payment Status
                        </label>
                        <select
                          value={paidStatus}
                          onChange={(e) =>
                            setPaidStatus(e.target.value as "Paid" | "Unpaid")
                          }
                          className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3 focus:border-[#191970] focus:outline-none"
                        >
                          <option value="Unpaid">Unpaid (Pay at Pickup)</option>
                          <option value="Paid">Paid in Advance</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold">Pickup Date</label>
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3 focus:border-[#191970] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-2 w-full rounded-xl bg-[#191970] py-4 text-xl font-bold text-white hover:opacity-95"
                    >
                      Save & Send Digital Receipt
                    </button>
                  </form>
                </section>

                {/* Right Column: Live Shop Queue */}
                <section className="space-y-4 lg:col-span-7">
                  <h3
                    className="text-2xl font-bold"
                    style={{ fontFamily: "var(--font-neuton), serif" }}
                  >
                    Current Shop Queue ({activeInvoices.length})
                  </h3>

                  {activeInvoices.map((order) => (
                    <div
                      key={order.id}
                      className={`flex flex-col justify-between gap-4 rounded-2xl p-6 shadow-sm sm:flex-row sm:items-center ${
                        nightMode ? "bg-stone-900" : "bg-white"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-stone-200 px-2.5 py-0.5 text-sm font-bold text-stone-800">
                            {order.id}
                          </span>
                          <span
                            className={`rounded-full px-3 py-0.5 text-sm font-bold ${
                              order.status === "Ready"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {order.status}
                          </span>
                          <span
                            className={`rounded-full px-3 py-0.5 text-sm font-bold ${
                              order.paidStatus === "Paid"
                                ? "bg-sky-100 text-sky-800"
                                : "bg-rose-100 text-rose-800"
                            }`}
                          >
                            {order.paidStatus}
                          </span>
                        </div>

                        <h4
                          className="text-2xl font-bold"
                          style={{ fontFamily: "var(--font-neuton), serif" }}
                        >
                          {order.customerName}
                        </h4>
                        <p className="opacity-85">
                          {order.shoeDetails} —{" "}
                          <strong>{order.repairType}</strong>
                        </p>
                        <p className="text-sm opacity-75">
                          📞 {order.phone} · 💰 ${order.cost} · 📅{" "}
                          {order.pickupDate}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2">
                        {order.status === "In Progress" && (
                          <button
                            onClick={() =>
                              handleMarkReady(
                                order.id,
                                order.customerName,
                                order.phone
                              )
                            }
                            className="rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white hover:bg-emerald-700"
                          >
                            Mark Ready (SMS)
                          </button>
                        )}
                        {order.status === "Ready" && (
                          <button
                            onClick={() => handleMarkPickedUp(order.id)}
                            className="rounded-xl bg-[#191970] px-5 py-3 font-bold text-white hover:opacity-90"
                          >
                            Confirm Picked Up
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </section>
              </div>
            </>
          )}

          {/* TAB 2: ACTIVE INVOICES (Payment status + Pickup reminders) */}
          {activeTab === "invoices" && (
            <>
              <header>
                <h2
                  className="text-4xl font-bold"
                  style={{ fontFamily: "var(--font-neuton), serif" }}
                >
                  Active Invoices & Reminders
                </h2>
                <p className="text-stone-500">
                  Customers who haven&apos;t picked up their shoes yet, payment
                  status, and reminder controls
                </p>
              </header>

              <div
                className={`overflow-hidden rounded-2xl shadow-sm ${
                  nightMode ? "bg-stone-900" : "bg-white"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 p-6">
                  <div>
                    <h3
                      className="text-2xl font-bold"
                      style={{ fontFamily: "var(--font-neuton), serif" }}
                    >
                      {activeInvoices.length} active orders awaiting pickup
                    </h3>
                    <p className="text-sm text-stone-500">
                      Click any payment badge to toggle Paid/Unpaid, or send an
                      SMS pickup reminder
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      triggerAlert(
                        `📲 Batch pickup reminders sent to all ${activeInvoices.length} waiting customers!`
                      )
                    }
                    className="rounded-xl bg-[#191970] px-6 py-3 font-bold text-white hover:opacity-90"
                  >
                    Send All Reminders ({activeInvoices.length})
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="border-b border-stone-200 text-sm uppercase text-stone-500">
                      <tr>
                        <th className="px-6 py-4">Customer</th>
                        <th className="px-6 py-4">Mobile</th>
                        <th className="px-6 py-4">Order / Shoes</th>
                        <th className="px-6 py-4">Payment Status</th>
                        <th className="px-6 py-4">Pickup Status</th>
                        <th className="px-6 py-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {activeInvoices.map((inv) => (
                        <tr key={inv.id}>
                          <td className="px-6 py-4 font-bold">
                            {inv.customerName}
                          </td>
                          <td className="px-6 py-4 text-stone-600">
                            {inv.phone}
                          </td>
                          <td className="px-6 py-4">
                            <span className="mr-2 rounded bg-sky-100 px-2.5 py-1 text-sm font-bold text-sky-900">
                              {inv.id}
                            </span>
                            <span>{inv.shoeDetails}</span>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => handleTogglePaid(inv.id)}
                              className={`rounded-full px-3.5 py-1 text-sm font-bold ${
                                inv.paidStatus === "Paid"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-rose-100 text-rose-800"
                              }`}
                            >
                              {inv.paidStatus} — ${inv.cost}
                            </button>
                          </td>
                          <td className="px-6 py-4 text-sm font-medium">
                            {inv.status === "Ready"
                              ? `Ready (${inv.daysSinceReady ?? 0}d waiting)`
                              : "In Progress"}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() =>
                                triggerAlert(
                                  `📲 Reminder sent to ${inv.customerName} (${inv.phone}) for ${inv.id}!`
                                )
                              }
                              className="rounded-lg border border-[#191970] px-4 py-2 text-sm font-bold text-[#191970] hover:bg-[#191970] hover:text-white"
                            >
                              Send Reminder
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* TAB 3: CUSTOMER INFO (Grouped by Month + "Present -" prefix) */}
          {activeTab === "customers" && (
            <>
              <header>
                <h2
                  className="text-4xl font-bold"
                  style={{ fontFamily: "var(--font-neuton), serif" }}
                >
                  Customer Info & Pick-Up History
                </h2>
                <p className="text-stone-500">
                  Organized by month — active/pending dates are labeled with{" "}
                  <strong>&ldquo;Present -&rdquo;</strong>
                </p>
              </header>

              <div className="space-y-6">
                {Object.entries(groupedCustomerHistory).map(
                  ([monthGroup, groupOrders]) => (
                    <section
                      key={monthGroup}
                      className={`rounded-2xl p-6 shadow-sm ${
                        nightMode ? "bg-stone-900" : "bg-white"
                      }`}
                    >
                      <div className="mb-4 flex items-center justify-between border-b border-stone-200 pb-3">
                        <h3
                          className="text-2xl font-bold text-[#191970]"
                          style={{ fontFamily: "var(--font-neuton), serif" }}
                        >
                          {monthGroup}
                        </h3>
                        <span className="rounded-full bg-stone-200 px-3 py-1 text-sm font-bold text-stone-800">
                          {groupOrders.length}{" "}
                          {groupOrders.length === 1 ? "Record" : "Records"}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {groupOrders.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-xl border border-stone-200 p-4"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold">
                                {item.customerName}
                              </span>
                              <span
                                className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                                  item.status === "Picked Up"
                                    ? "bg-stone-200 text-stone-700"
                                    : "bg-amber-100 text-amber-800"
                                }`}
                              >
                                {item.status === "Picked Up"
                                  ? `Picked Up (${item.pickupDate})`
                                  : `Pending Pickup (${item.pickupDate})`}
                              </span>
                            </div>
                            <p className="mt-1 text-sm text-stone-600">
                              📞 {item.phone} · Ticket: {item.id}
                            </p>
                            <p className="mt-2 font-medium">
                              {item.shoeDetails} — {item.repairType} ($
                              {item.cost})
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )
                )}
              </div>
            </>
          )}

          {/* TAB 4: PURCHASES & EXPENSES */}
          {activeTab === "expenses" && (
            <>
              <header>
                <h2
                  className="text-4xl font-bold"
                  style={{ fontFamily: "var(--font-neuton), serif" }}
                >
                  Purchases & Expenses
                </h2>
                <p className="text-stone-500">
                  Track leather, soles, glues, and supply restock dates
                </p>
              </header>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Add Material Form */}
                <section
                  className={`rounded-2xl p-6 shadow-sm lg:col-span-5 ${
                    nightMode ? "bg-stone-900" : "bg-white"
                  }`}
                >
                  <h3
                    className="mb-4 text-2xl font-bold"
                    style={{ fontFamily: "var(--font-neuton), serif" }}
                  >
                    Add Shop Expense
                  </h3>
                  <form onSubmit={handleAddExpense} className="space-y-4">
                    <div>
                      <label className="block font-semibold">
                        Material / Supply Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={materialName}
                        onChange={(e) => setMaterialName(e.target.value)}
                        placeholder="e.g. Black Leather Sheets"
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3 focus:border-[#191970] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold">Cost ($) *</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={materialCost}
                        onChange={(e) => setMaterialCost(e.target.value)}
                        placeholder="65.00"
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3 focus:border-[#191970] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold">
                        Date Needed By *
                      </label>
                      <input
                        type="date"
                        required
                        value={materialDate}
                        onChange={(e) => setMaterialDate(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3 focus:border-[#191970] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#191970] py-4 text-xl font-bold text-white hover:opacity-95"
                    >
                      Add Expense
                    </button>
                  </form>
                </section>

                {/* Expense Items List + Running Total */}
                <section className="space-y-4 lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <h3
                      className="text-2xl font-bold"
                      style={{ fontFamily: "var(--font-neuton), serif" }}
                    >
                      Supply & Material List
                    </h3>
                    <span className="rounded-xl bg-[#191970] px-4 py-1.5 text-base font-bold text-white">
                      Total: $
                      {expenses
                        .reduce((sum, item) => sum + parseFloat(item.cost), 0)
                        .toFixed(2)}
                    </span>
                  </div>

                  {expenses.map((exp) => (
                    <div
                      key={exp.id}
                      className={`flex items-center justify-between rounded-2xl p-5 shadow-sm ${
                        nightMode ? "bg-stone-900" : "bg-white"
                      }`}
                    >
                      <div>
                        <h4
                          className="text-xl font-bold"
                          style={{ fontFamily: "var(--font-neuton), serif" }}
                        >
                          {exp.material}
                        </h4>
                        <p className="text-sm text-stone-500">
                          📅 Needed by: <strong>{exp.neededByDate}</strong>
                        </p>
                      </div>
                      <span className="text-2xl font-bold text-[#191970]">
                        ${exp.cost}
                      </span>
                    </div>
                  ))}
                </section>
              </div>
            </>
          )}

          {/* TAB 5: SETTINGS (Profile, Text Size, Night Mode, Branches, Log Out) */}
          {activeTab === "settings" && (
            <>
              <header>
                <h2
                  className="text-4xl font-bold"
                  style={{ fontFamily: "var(--font-neuton), serif" }}
                >
                  Shop Settings
                </h2>
                <p className="text-stone-500">
                  Manage owner profile, accessibility text size, branches, and
                  appearance
                </p>
              </header>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <section
                  className={`space-y-5 rounded-2xl p-6 shadow-sm ${
                    nightMode ? "bg-stone-900" : "bg-white"
                  }`}
                >
                  <h3
                    className="text-2xl font-bold"
                    style={{ fontFamily: "var(--font-neuton), serif" }}
                  >
                    Owner Profile & Display
                  </h3>

                  <div>
                    <label className="block font-semibold">Owner Name</label>
                    <input
                      type="text"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold">Email Address</label>
                    <input
                      type="email"
                      value={ownerEmail}
                      onChange={(e) => setOwnerEmail(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-stone-300 bg-transparent p-3"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold">
                      Text Size (Accessibility)
                    </label>
                    <div className="mt-2 grid grid-cols-3 gap-3">
                      {(["normal", "large", "xlarge"] as const).map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setTextSize(size)}
                          className={`rounded-xl border py-3 font-bold capitalize ${
                            textSize === size
                              ? "border-[#191970] bg-[#191970] text-white"
                              : "border-stone-300"
                          }`}
                        >
                          {size === "xlarge" ? "Extra Large" : size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-stone-200 pt-4">
                    <div>
                      <p className="font-bold">Night Mode</p>
                      <p className="text-sm text-stone-500">
                        Switch main workspace to dark background
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setNightMode(!nightMode)}
                      className={`rounded-full px-5 py-2.5 font-bold ${
                        nightMode
                          ? "bg-emerald-600 text-white"
                          : "bg-stone-200 text-stone-800"
                      }`}
                    >
                      {nightMode ? "On 🌙" : "Off ☀️"}
                    </button>
                  </div>
                </section>

                {/* Branch Management & Log Out */}
                <section
                  className={`flex flex-col justify-between space-y-6 rounded-2xl p-6 shadow-sm ${
                    nightMode ? "bg-stone-900" : "bg-white"
                  }`}
                >
                  <div className="space-y-4">
                    <h3
                      className="text-2xl font-bold"
                      style={{ fontFamily: "var(--font-neuton), serif" }}
                    >
                      Manage Shop Branches
                    </h3>
                    <p className="text-sm text-stone-500">
                      Add another store location to switch between them in the
                      sidebar.
                    </p>

                    <form onSubmit={handleAddBranch} className="flex gap-3">
                      <input
                        type="text"
                        value={newBranchName}
                        onChange={(e) => setNewBranchName(e.target.value)}
                        placeholder="e.g. Fordham Road Branch"
                        className="flex-1 rounded-lg border border-stone-300 bg-transparent p-3"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-[#191970] px-5 py-3 font-bold text-white"
                      >
                        + Add Branch
                      </button>
                    </form>

                    <div className="space-y-2 pt-2">
                      {branches.map((b) => (
                        <div
                          key={b}
                          className="flex items-center justify-between rounded-lg border border-stone-200 px-4 py-2.5"
                        >
                          <span className="font-medium">🏪 {b}</span>
                          {currentBranch === b && (
                            <span className="rounded bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                              Active
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-stone-200 pt-4">
                    <button
                      type="button"
                      onClick={() => setIsLoggedOut(true)}
                      className="w-full rounded-xl bg-rose-600 py-3.5 text-lg font-bold text-white hover:bg-rose-700"
                    >
                      Log Out of SoleMate
                    </button>
                  </div>
                </section>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
