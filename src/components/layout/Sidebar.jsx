import React from "react";

import {
  LayoutDashboard,
  Building2,
  Users,
  BriefcaseMedical,
  Stethoscope,
  FlaskConical,
  Pill,
  Ambulance,
  Handshake,
  FileText,
  ShieldCheck,
  Settings,
  ChevronDown,
  X,
} from "lucide-react";

function Sidebar({
  sidebarOpen,
  setSidebarOpen,
}) {

  const menuItems = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={20} />,
    },

    {
      title: "Organization",
      icon: <Building2 size={20} />,
    },

    {
      title: "User Management",
      icon: <Users size={20} />,
      active: true,
    },

    {
      title: "Services",
      icon: <BriefcaseMedical size={20} />,
      arrow: true,
    },

    {
      title: "Consultation",
      icon: <Stethoscope size={20} />,
    },

    {
      title: "Lab test Booking",
      icon: <FlaskConical size={20} />,
    },

    {
      title: "Medicine Orders",
      icon: <Pill size={20} />,
    },

    {
      title: "Ambulance booking",
      icon: <Ambulance size={20} />,
    },

    {
      title: "Vendor & Partners",
      icon: <Handshake size={20} />,
    },

    {
      title: "Report",
      icon: <FileText size={20} />,
    },

    {
      title: "User Access",
      icon: <ShieldCheck size={20} />,
    },

    {
      title: "Setting",
      icon: <Settings size={20} />,
    },
  ];

  return (
    <>
      {/* OVERLAY */}

      {sidebarOpen && (

        <div
          onClick={() =>
            setSidebarOpen(false)
          }
          className="
            fixed inset-0
            bg-black/40
            backdrop-blur-[2px]
            z-40
            lg:hidden
          "
        />

      )}

      {/* SIDEBAR */}

      <div
  className={`
    fixed
    top-0
    left-0
    bottom-0

    z-50

    w-[290px]
    sm:w-[300px]

    h-screen
    overflow-hidden

    bg-white
    border-r border-gray-200
    shadow-sm

    flex flex-col
    justify-between

    transition-all
    duration-300

    ${
      sidebarOpen
        ? "translate-x-0"
        : "-translate-x-full lg:translate-x-0"
    }
  `}
>

        {/* TOP */}

        <div
  className="
    flex-1
    overflow-y-auto
  "
>

          {/* LOGO */}

          <div
            className="
              h-[80px]
              px-6
              border-b border-gray-200

              flex items-center
              justify-between
            "
          >

            {/* LOGO */}

            <div>

              <h1
                className="
                  text-[40px]
                  italic
                  font-bold
                  text-green-600
                  leading-none
                "
              >
                Jiva
              </h1>

              <p
                className="
                  text-orange-500
                  text-[11px]
                  font-semibold
                  tracking-[3px]
                  mt-1
                "
              >
                HEALTH
              </p>

            </div>

            {/* CLOSE */}

            <button
              className="
                lg:hidden

                w-10 h-10
                rounded-xl

                border border-gray-200

                flex items-center
                justify-center

                hover:bg-gray-50
                transition-all
              "
              onClick={() =>
                setSidebarOpen(false)
              }
            >

              <X size={22} />

            </button>

          </div>

          {/* MENU */}

          <div
            className="
              p-4
              space-y-2
            "
          >

            {menuItems.map(
              (item, index) => (

                <div
                  key={index}
                  className={`
                    flex items-center
                    justify-between

                    px-4 py-3

                    rounded-2xl

                    cursor-pointer

                    transition-all

                    border

                    ${
                      item.active
                        ? `
                          bg-[#D9EFE7]
                          text-[#00775C]
                          border-[#B8E2D4]
                          shadow-sm
                        `
                        : `
                          bg-white
                          border-transparent
                          hover:bg-gray-50
                          hover:border-gray-200
                        `
                    }
                  `}
                >

                  {/* LEFT */}

                  <div
                    className="
                      flex items-center
                      gap-3
                    "
                  >

                    {/* ICON */}

                    <div className="shrink-0">

                      {item.icon}

                    </div>

                    {/* TITLE */}

                    <span
                      className="
                        text-[15px]
                        font-medium
                      "
                    >
                      {item.title}
                    </span>

                  </div>

                  {/* ARROW */}

                  {item.arrow && (

                    <ChevronDown
                      size={18}
                    />

                  )}

                </div>
              )
            )}

          </div>

        </div>

        {/* ADMIN */}

        <div
          className="
            p-5
            border-t border-gray-200
            bg-white
          "
        >

          <div
            className="
              flex items-center
              gap-4
            "
          >

            {/* AVATAR */}

            <div
              className="
                w-12 h-12
                rounded-full

                bg-[#00775C]
                text-white

                flex items-center
                justify-center

                font-semibold

                shadow-sm

                shrink-0
              "
            >
              AD
            </div>

            {/* INFO */}

            <div className="min-w-0">

              <h3
                className="
                  font-semibold
                  text-gray-800
                  truncate
                "
              >
                Admin User
              </h3>

              <p
                className="
                  text-xs
                  text-gray-400
                  truncate
                "
              >
                Admin@healthcare.com
              </p>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Sidebar;