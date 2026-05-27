import React from "react";

import {
  Search,
  Bell,
  Moon,
  Menu,
} from "lucide-react";

function Topbar({
  setSidebarOpen,
}) {

  return (
    <div
      className="
        h-auto
        min-h-[80px]
        px-4 lg:px-8
        py-4
        flex items-center
        justify-between
        gap-4
        flex-wrap
        border-b border-gray-200
        bg-white
        sticky top-0
        z-40
      "
    >

      {/* LEFT */}

      <div
        className="
          flex items-center
          gap-4
        "
      >

        {/* MENU */}

        <button
          className="
            lg:hidden
            w-10 h-10
            rounded-xl
            border border-gray-200
            flex items-center
            justify-center
            bg-white
            shadow-sm
          "
          onClick={() =>
            setSidebarOpen(true)
          }
        >

          <Menu size={24} />

        </button>

      </div>

      {/* SEARCH */}

      <div
        className="
          order-3 lg:order-2
          w-full lg:flex-1
          flex justify-center
        "
      >

        <div
          className="
            relative
            w-full
            max-w-2xl
          "
        >

          {/* SEARCH ICON */}

          <Search
            size={18}
            className="
              absolute
              left-4 top-1/2
              -translate-y-1/2
              text-gray-400
            "
          />

          {/* INPUT */}

          <input
            type="text"
            placeholder="Search..."
            className="
              w-full
              h-[50px]
              bg-[#F8F9FB]
              border border-gray-300
              rounded-xl
              pl-12 pr-4
              outline-none
              text-sm
              focus:border-[#00775C]
              transition-all
            "
          />

        </div>

      </div>

      {/* RIGHT */}

      <div
        className="
          order-2 lg:order-3
          flex items-center
          gap-3
          ml-auto
        "
      >

        {/* DARK MODE */}

        <button
          className="
            w-10 h-10
            rounded-xl
            border border-gray-200
            bg-white
            flex items-center
            justify-center
            shadow-sm
            hover:bg-gray-50
            transition-all
          "
        >

          <Moon size={18} />

        </button>

        {/* NOTIFICATION */}

        <button
          className="
            relative
            w-10 h-10
            rounded-xl
            border border-gray-200
            bg-white
            flex items-center
            justify-center
            shadow-sm
            hover:bg-gray-50
            transition-all
          "
        >

          <Bell size={18} />

          {/* BADGE */}

          <span
            className="
              absolute
              -top-1 -right-1
              bg-red-500
              text-white
              text-[10px]
              w-5 h-5
              rounded-full
              flex items-center
              justify-center
            "
          >
            1
          </span>

        </button>

        {/* PROFILE */}

        <div
          className="
            w-11 h-11
            rounded-full
            bg-[#00775C]
            text-white
            flex items-center
            justify-center
            font-semibold
            shrink-0
            shadow-sm
          "
        >
          AD
        </div>

      </div>

    </div>
  );
}

export default Topbar;