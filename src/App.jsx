import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Car,
  Clock,
  Fuel,
  Gauge,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

const vehicles = [
  {
    id: 1,
    name: "Toyota Vios",
    category: "Sedan",
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    price: 1800,
    badge: "Budget Pick",
    image: "/cars/toyota-vios.jpg",
    features: ["Self-drive", "Fuel efficient", "Daily rental"],
  },
  {
    id: 2,
    name: "Mitsubishi Xpander",
    category: "MPV",
    seats: 7,
    transmission: "Automatic",
    fuel: "Gasoline",
    price: 2800,
    badge: "Family Choice",
    image: "/cars/mitsubishi-xpander.jpg",
    features: ["7-seater", "Family trips", "Comfort ride"],
  },
  {
    id: 3,
    name: "Toyota Innova",
    category: "MPV",
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    price: 3200,
    badge: "Most Requested",
    image: "/cars/toyota-innova.jpg",
    features: ["Diesel", "Long drive", "With driver option"],
  },
  {
    id: 4,
    name: "Toyota Hiace",
    category: "Van",
    seats: 14,
    transmission: "Manual",
    fuel: "Diesel",
    price: 4500,
    badge: "Group Travel",
    image: "/cars/toyota-hiace.jpg",
    features: ["14-seater", "Airport transfer", "Group tours"],
  },
];

const serviceTypes = [
  "Self Drive",
  "With Driver",
  "Airport Transfer",
  "Point-to-Point",
  "Long-Term Rental",
];

const locations = [
  "Santo Tomas, Batangas",
  "Tanauan, Batangas",
  "Lipa City",
  "Batangas City",
  "NAIA Airport",
];

function formatPeso(amount) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);
}

function Button({ children, className = "", variant = "primary", ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition active:scale-[0.98]";

  const styles = {
    primary:
      "bg-slate-950 text-white shadow-lg shadow-slate-950/20 hover:bg-slate-800",
    light:
      "bg-white text-slate-950 shadow-lg shadow-slate-950/10 hover:bg-slate-100",
    ghost:
      "border border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/20",
    outline:
      "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50",
  };

  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Field({ label, children }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}

function StatCard({ icon: Icon, title, text }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-black text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    </div>
  );
}

export default function App() {
  const [service, setService] = useState("Self Drive");
  const [pickup, setPickup] = useState("Santo Tomas, Batangas");
  const [returnLocation, setReturnLocation] = useState("Santo Tomas, Batangas");
  const [pickupDate, setPickupDate] = useState("2026-06-01");
  const [returnDate, setReturnDate] = useState("2026-06-03");
  const [vehicleType, setVehicleType] = useState("All");
  const [selectedVehicle, setSelectedVehicle] = useState(vehicles[1]);

  const days = useMemo(() => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const difference = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return Math.max(difference, 1);
  }, [pickupDate, returnDate]);

  const filteredVehicles = useMemo(() => {
    if (vehicleType === "All") return vehicles;
    return vehicles.filter((vehicle) => vehicle.category === vehicleType);
  }, [vehicleType]);

  const rentalSubtotal = selectedVehicle.price * days;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-slate-950/20">
              <Car className="h-6 w-6" />
            </div>
            <div>
              <p className="text-lg font-black tracking-tight">
                Familia Car Rentals
              </p>
              <p className="text-xs font-medium text-slate-500">
                Modern booking prototype
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a href="#vehicles" className="hover:text-slate-950">
              Vehicles
            </a>
            <a href="#booking" className="hover:text-slate-950">
              Booking
            </a>
            <a href="#process" className="hover:text-slate-950">
              Process
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button className="hidden sm:inline-flex">
              <Phone className="h-4 w-4" />
              Contact
            </Button>
            <button className="rounded-2xl border border-slate-200 bg-white p-3 md:hidden">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-slate-950">
          <div className="absolute inset-0">
            <img
              src={vehicles[1].image}
              alt={vehicles[1].name}
              className="h-full w-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/40" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="flex flex-col justify-center"
            >
              <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
                <Sparkles className="h-4 w-4" />
                Car rental booking prototype
              </div>

              <h1 className="max-w-4xl text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
                Rent the right car for every trip.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Book reliable vehicles for family trips, business travel,
                airport transfers, and long drives with Familia Car Rentals.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#booking">
                  <Button variant="light" className="py-4">
                    Start booking
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
                <a href="#vehicles">
                  <Button variant="ghost" className="py-4">
                    View vehicles
                  </Button>
                </a>
              </div>

              <div className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
                {[
                  ["4+", "Available cars"],
                  ["5", "Service types"],
                  ["24/7", "Booking form"],
                ].map(([number, label]) => (
                  <div
                    key={label}
                    className="rounded-3xl border border-white/10 bg-white/10 p-5 text-white backdrop-blur"
                  >
                    <p className="text-3xl font-black">{number}</p>
                    <p className="mt-1 text-sm text-slate-300">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              id="booking"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="rounded-[2rem] border border-white/10 bg-white p-6 shadow-2xl sm:p-8"
            >
              <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">
                Search Rental
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">
                Find your car
              </h2>

              <div className="mt-7 grid gap-4">
                <Field label="Service Type">
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950 focus:bg-white"
                  >
                    {serviceTypes.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Pick-up Location">
                    <select
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950 focus:bg-white"
                    >
                      {locations.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Return Location">
                    <select
                      value={returnLocation}
                      onChange={(e) => setReturnLocation(e.target.value)}
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950 focus:bg-white"
                    >
                      {locations.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Pick-up Date">
                    <input
                      type="date"
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950 focus:bg-white"
                    />
                  </Field>

                  <Field label="Return Date">
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950 focus:bg-white"
                    />
                  </Field>
                </div>

                <Button className="mt-2 py-4">
                  <Search className="h-4 w-4" />
                  Search available cars
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={ShieldCheck}
              title="Verified cars"
              text="Show car details, rental rules, and customer requirements."
            />
            <StatCard
              icon={Wallet}
              title="Clear pricing"
              text="Display daily rates and estimated rental totals."
            />
            <StatCard
              icon={Clock}
              title="Fast inquiry"
              text="Customers can send booking requests without messaging first."
            />
            <StatCard
              icon={MessageCircle}
              title="Manual approval"
              text="Familia can confirm vehicle availability before approval."
            />
          </div>
        </section>

        <section id="vehicles" className="mx-auto max-w-7xl px-5 py-12">
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">
                Vehicle Fleet
              </p>
              <h2 className="mt-2 text-4xl font-black tracking-tight">
                Choose a vehicle
              </h2>
              <p className="mt-3 max-w-2xl text-slate-600">
                Browse available vehicles, compare seats and rates, then submit
                a booking request.
              </p>
            </div>

            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold outline-none md:w-56"
            >
              <option>All</option>
              <option>Sedan</option>
              <option>MPV</option>
              <option>Van</option>
            </select>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {filteredVehicles.map((vehicle) => (
              <motion.article
                key={vehicle.id}
                whileHover={{ y: -6 }}
                className={`overflow-hidden rounded-[2rem] border bg-white shadow-sm transition ${
                  selectedVehicle.id === vehicle.id
                    ? "border-slate-950 ring-4 ring-slate-950/10"
                    : "border-slate-200"
                }`}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-black text-slate-950 shadow">
                    {vehicle.badge}
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-black">{vehicle.name}</h3>
                      <p className="text-sm font-semibold text-slate-500">
                        {vehicle.category}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black">
                        {formatPeso(vehicle.price)}
                      </p>
                      <p className="text-xs text-slate-500">per day</p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2 text-xs font-semibold text-slate-600">
                    <div className="rounded-2xl bg-slate-100 p-3">
                      <Users className="mb-1 h-4 w-4" />
                      {vehicle.seats} seats
                    </div>
                    <div className="rounded-2xl bg-slate-100 p-3">
                      <Gauge className="mb-1 h-4 w-4" />
                      {vehicle.transmission}
                    </div>
                    <div className="rounded-2xl bg-slate-100 p-3">
                      <Fuel className="mb-1 h-4 w-4" />
                      {vehicle.fuel}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {vehicle.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Button
                    onClick={() => setSelectedVehicle(vehicle)}
                    className="mt-5 w-full"
                  >
                    Select vehicle
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="booking-request" className="mx-auto max-w-7xl px-5 py-14">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">
                Request Form
              </p>
              <h2 className="mt-2 text-4xl font-black tracking-tight">
                Send a booking request
              </h2>

              <div className="mt-7 grid gap-4">
                <Field label="Full Name">
                  <input
                    placeholder="Juan Dela Cruz"
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950 focus:bg-white"
                  />
                </Field>

                <Field label="Phone / Messenger">
                  <input
                    placeholder="09XX XXX XXXX"
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950 focus:bg-white"
                  />
                </Field>

                <Field label="Special Request">
                  <textarea
                    rows="5"
                    placeholder="Example: with driver, airport pickup, delivery to our house..."
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950 focus:bg-white"
                  />
                </Field>

                <Button className="py-4">Submit request</Button>

                <p className="text-sm leading-6 text-slate-500">
                  This form can later connect to a database, admin dashboard,
                  Gmail, Messenger, or SMS notification system.
                </p>
              </div>
            </div>

            <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-2xl sm:p-8">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">
                Booking Summary
              </p>

              <div className="mt-6 flex gap-5">
                <img
                  src={selectedVehicle.image}
                  alt={selectedVehicle.name}
                  className="h-32 w-40 rounded-3xl object-cover"
                />
                <div>
                  <h3 className="text-3xl font-black">
                    {selectedVehicle.name}
                  </h3>
                  <p className="mt-1 font-semibold text-slate-300">
                    {service}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-white/10 px-3 py-1">
                      {selectedVehicle.seats} seats
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1">
                      {selectedVehicle.transmission}
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1">
                      {selectedVehicle.fuel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-4 text-sm">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="flex items-center gap-2 text-slate-300">
                    <MapPin className="h-4 w-4" />
                    Pick-up
                  </span>
                  <strong>{pickup}</strong>
                </div>

                <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="flex items-center gap-2 text-slate-300">
                    <MapPin className="h-4 w-4" />
                    Return
                  </span>
                  <strong>{returnLocation}</strong>
                </div>

                <div className="flex justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="flex items-center gap-2 text-slate-300">
                    <CalendarDays className="h-4 w-4" />
                    Duration
                  </span>
                  <strong>
                    {days} day{days > 1 ? "s" : ""}
                  </strong>
                </div>

                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-slate-300">Daily rate</span>
                  <strong>{formatPeso(selectedVehicle.price)}</strong>
                </div>

                <div className="flex justify-between pt-2 text-2xl font-black">
                  <span>Estimated total</span>
                  <span>{formatPeso(rentalSubtotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-5">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">
              Process
            </p>
            <h2 className="mt-2 text-4xl font-black tracking-tight">
              Simple booking flow
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-3 lg:grid-cols-6">
              {[
                "Search",
                "Choose car",
                "Send request",
                "Confirm",
                "Pick up",
                "Return",
              ].map((step, index) => (
                <div
                  key={step}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 font-black text-white">
                    {index + 1}
                  </div>
                  <h3 className="font-black">{step}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {index === 0 && "Select date, service, and location."}
                    {index === 1 && "Compare cars, seats, and rates."}
                    {index === 2 && "Submit customer details."}
                    {index === 3 && "Familia checks availability."}
                    {index === 4 && "Customer receives the car."}
                    {index === 5 && "Complete return inspection."}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}