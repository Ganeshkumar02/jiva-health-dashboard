import React, { useState } from "react";

import { useLocation } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import UserTabs from "../components/tabs/UserTabs";

import {
  CalendarDays,
  Activity,
  Users,
  CreditCard,
  ChevronDown,
} from "lucide-react";

function UserDetails() {

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const location = useLocation();

  const user = location.state?.user;

 return (

  <div
    className="
      bg-[#F8F9FB]
      min-h-screen
      overflow-x-hidden
    "
  >

    {/* SIDEBAR */}

    <Sidebar
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
    />

    {/* MAIN CONTENT */}

    <main
      className="
        lg:ml-[300px]
        min-h-screen
      "
    >

      {/* TOPBAR */}

      <Topbar
        setSidebarOpen={setSidebarOpen}
      />

      {/* PAGE CONTENT */}

      <div
        className="
          px-4
          lg:px-6
          py-5
        "
      >

          {/* BACK */}

          <button
            onClick={() =>
              window.history.back()
            }
            className="
              text-[13px]
              text-gray-500
              mb-5
              flex items-center gap-2
            "
          >
            ← Back to User Management
          </button>

          {/* PROFILE TOP */}

          <div
            className="
              bg-white
              border border-gray-200
              shadow-sm
              rounded-3xl
              p-5 lg:p-6
              flex flex-col
              xl:flex-row
              justify-between
              gap-6
            "
          >

            {/* LEFT */}

            <div
              className="
                flex flex-col
                sm:flex-row
                gap-5
              "
            >

              {/* AVATAR */}

              <div
                className="
                  w-[74px] h-[74px]
                  rounded-full
                  bg-[#D9EFE7]
                  text-[#00775C]
                  flex items-center
                  justify-center
                  text-[32px]
                  font-semibold
                  shrink-0
                "
              >
                {user?.name?.charAt(0)}
              </div>

              {/* INFO */}

              <div>

                <h1
                  className="
                    text-[24px]
                    lg:text-[28px]
                    font-semibold
                    text-gray-900
                  "
                >
                  {user?.name}
                </h1>

                {/* BADGES */}

                <div
                  className="
                    flex flex-wrap
                    items-center
                    gap-2
                    mt-2
                  "
                >

                  <span
                    className="
                      bg-green-100
                      text-green-600
                      text-[11px]
                      px-2 py-[3px]
                      rounded-full
                    "
                  >
                    {user?.status}
                  </span>

                  <span
                    className="
                      bg-gray-100
                      text-[11px]
                      px-2 py-[3px]
                      rounded-full
                    "
                  >
                    {user?.role}
                  </span>

                  <span
                    className="
                      bg-gray-100
                      text-[11px]
                      px-2 py-[3px]
                      rounded-full
                    "
                  >
                    Normal User
                  </span>

                  <span
                    className="
                      text-gray-400
                      text-sm
                    "
                  >
                    ID: #{user?.id}
                  </span>

                </div>

                {/* JOINED */}

                <div
                  className="
                    flex flex-wrap
                    gap-5
                    mt-3
                    text-[14px]
                    text-gray-500
                  "
                >

                  <div className="flex gap-2">

                    <CalendarDays size={15} />

                    Joined 1/15/2025

                  </div>

                  <div className="flex gap-2">

                    <Activity size={15} />

                    Last active 4/2/2026

                  </div>

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div
              className="
                flex flex-wrap
                items-center
                gap-3
              "
            >

              {/* PRIME */}

              <button
                className="
                  bg-[#F59E0B]
                  text-white
                  h-[42px]
                  px-5
                  rounded-xl
                  text-sm
                  font-medium
                  hover:opacity-90
                  transition-all
                "
              >
                Upgrade to Prime
              </button>

              {/* STATUS */}

              <button
                className="
                  bg-white
                  border border-gray-200
                  shadow-sm
                  h-[42px]
                  min-w-[160px]
                  px-4
                  rounded-xl
                  flex items-center
                  justify-between
                  text-sm
                "
              >

                Active

                <ChevronDown size={15} />

              </button>

            </div>

          </div>

          {/* STATS */}

          <div
            className="
              grid grid-cols-1
              sm:grid-cols-2
              xl:grid-cols-4
              gap-4
              mt-6
            "
          >

            {/* CARD */}

            <div
              className="
                bg-white
                border border-gray-200
                rounded-2xl
                px-5 py-4
                flex justify-between
                items-center
                shadow-sm
              "
            >

              <div>

                <p
                  className="
                    text-[#7E8799]
                    text-[13px]
                  "
                >
                  Total Orders
                </p>

                <h2
                  className="
                    text-[34px]
                    font-semibold
                    mt-2
                  "
                >
                  6
                </h2>

              </div>

              <div
                className="
                  w-[48px] h-[48px]
                  rounded-xl
                  bg-blue-100
                  flex items-center
                  justify-center
                  shrink-0
                "
              >

                <CalendarDays
                  size={22}
                  className="text-blue-600"
                />

              </div>

            </div>

            {/* CARD */}

            <div
              className="
                bg-white
                border border-gray-200
                rounded-2xl
                px-5 py-4
                flex justify-between
                items-center
                shadow-sm
              "
            >

              <div>

                <p
                  className="
                    text-[#7E8799]
                    text-[13px]
                  "
                >
                  Total Booking &
                  Appointment
                </p>

                <h2
                  className="
                    text-[34px]
                    font-semibold
                    mt-2
                    text-[#00775C]
                  "
                >
                  5
                </h2>

              </div>

              <div
                className="
                  w-[48px] h-[48px]
                  rounded-xl
                  bg-[#D9EFE7]
                  flex items-center
                  justify-center
                  shrink-0
                "
              >

                <Activity
                  size={22}
                  className="text-[#00775C]"
                />

              </div>

            </div>

            {/* CARD */}

            <div
              className="
                bg-white
                border border-gray-200
                rounded-2xl
                px-5 py-4
                flex justify-between
                items-center
                shadow-sm
              "
            >

              <div>

                <p
                  className="
                    text-[#7E8799]
                    text-[13px]
                  "
                >
                  Total Family Member
                </p>

                <h2
                  className="
                    text-[34px]
                    font-semibold
                    mt-2
                    text-[#00775C]
                  "
                >
                  10
                </h2>

              </div>

              <div
                className="
                  w-[48px] h-[48px]
                  rounded-xl
                  bg-[#D9EFE7]
                  flex items-center
                  justify-center
                  shrink-0
                "
              >

                <Users
                  size={22}
                  className="text-[#00775C]"
                />

              </div>

            </div>

            {/* CARD */}

            <div
              className="
                bg-white
                border border-gray-200
                rounded-2xl
                px-5 py-4
                flex justify-between
                items-center
                shadow-sm
              "
            >

              <div>

                <p
                  className="
                    text-[#7E8799]
                    text-[13px]
                  "
                >
                  Total Spent
                </p>

                <h2
                  className="
                    text-[34px]
                    font-semibold
                    mt-2
                  "
                >
                  ₹24500.00
                </h2>

              </div>

              <div
                className="
                  w-[48px] h-[48px]
                  rounded-xl
                  bg-[#D9EFE7]
                  flex items-center
                  justify-center
                  shrink-0
                "
              >

                <CreditCard
                  size={22}
                  className="text-[#00775C]"
                />

              </div>

            </div>

          </div>

          {/* USER TABS */}

          <div className="mt-4">

            <UserTabs user={user} />

          </div>

     </div>

    </main>

  </div>

);
}

export default UserDetails;