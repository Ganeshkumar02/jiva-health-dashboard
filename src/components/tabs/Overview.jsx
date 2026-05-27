import React from "react";

import {
  Pencil,
  Trash2,
  Plus,
  Home,
  Mail,
  Phone,
  CalendarDays,
  User,
  Heart,
} from "lucide-react";

function Overview() {

  return (
    <div
      className="
        grid grid-cols-1
        xl:grid-cols-2
        gap-6
      "
    >

      {/* PERSONAL INFO */}

      <div
        className="
          bg-white
          border border-gray-200
          rounded-2xl
          p-5 lg:p-6
          shadow-sm
        "
      >

        {/* TOP */}

        <div
          className="
            flex flex-col
            sm:flex-row
            sm:items-center
            justify-between
            gap-4
            mb-6
          "
        >

          <h2
            className="
              text-xl
              font-semibold
            "
          >
            Personal Information
          </h2>

          <button
            className="
              h-[42px]
              px-4
              border border-gray-200
              rounded-xl
              flex items-center
              gap-2
              text-sm
              hover:bg-gray-50
              transition-all
              w-fit
            "
          >

            <Pencil size={16} />

            Edit

          </button>

        </div>

        {/* INFO */}

        <div className="space-y-5">

          {/* EMAIL */}

          <div
            className="
              flex flex-col
              sm:flex-row
              sm:items-center
              gap-2 sm:gap-3
            "
          >

            <div
              className="
                flex items-center
                gap-3
                min-w-[160px]
              "
            >

              <Mail
                size={18}
                className="text-[#00775C]"
              />

              <p
                className="
                  text-[#6B7280]
                  text-sm
                "
              >
                Email:
              </p>

            </div>

            <h3
              className="
                font-medium
                text-gray-800
                break-all
              "
            >
              alice@gmail.com
            </h3>

          </div>

          {/* PHONE */}

          <div
            className="
              flex flex-col
              sm:flex-row
              sm:items-center
              gap-2 sm:gap-3
            "
          >

            <div
              className="
                flex items-center
                gap-3
                min-w-[160px]
              "
            >

              <Phone
                size={18}
                className="text-[#00775C]"
              />

              <p
                className="
                  text-[#6B7280]
                  text-sm
                "
              >
                Phone:
              </p>

            </div>

            <h3
              className="
                font-medium
                text-gray-800
              "
            >
              9876543210
            </h3>

          </div>

          {/* DOB */}

          <div
            className="
              flex flex-col
              sm:flex-row
              sm:items-center
              gap-2 sm:gap-3
            "
          >

            <div
              className="
                flex items-center
                gap-3
                min-w-[160px]
              "
            >

              <CalendarDays
                size={18}
                className="text-[#00775C]"
              />

              <p
                className="
                  text-[#6B7280]
                  text-sm
                "
              >
                Date of Birth:
              </p>

            </div>

            <h3
              className="
                font-medium
                text-gray-800
              "
            >
              05/09/2002
            </h3>

          </div>

          {/* GENDER */}

          <div
            className="
              flex flex-col
              sm:flex-row
              sm:items-center
              gap-2 sm:gap-3
            "
          >

            <div
              className="
                flex items-center
                gap-3
                min-w-[160px]
              "
            >

              <User
                size={18}
                className="text-[#00775C]"
              />

              <p
                className="
                  text-[#6B7280]
                  text-sm
                "
              >
                Gender:
              </p>

            </div>

            <h3
              className="
                font-medium
                text-gray-800
              "
            >
              Female
            </h3>

          </div>

          {/* BLOOD */}

          <div
            className="
              flex flex-col
              sm:flex-row
              sm:items-center
              gap-2 sm:gap-3
            "
          >

            <div
              className="
                flex items-center
                gap-3
                min-w-[160px]
              "
            >

              <Heart
                size={18}
                className="text-[#00775C]"
              />

              <p
                className="
                  text-[#6B7280]
                  text-sm
                "
              >
                Blood Group:
              </p>

            </div>

            <h3
              className="
                font-medium
                text-gray-800
              "
            >
              O+
            </h3>

          </div>

        </div>

      </div>

      {/* ADDRESS */}

      <div
        className="
          bg-white
          border border-gray-200
          rounded-2xl
          p-5 lg:p-6
          shadow-sm
        "
      >

        {/* TOP */}

        <div
          className="
            flex flex-col
            sm:flex-row
            sm:items-center
            justify-between
            gap-4
            mb-6
          "
        >

          <h2
            className="
              text-xl
              font-semibold
            "
          >
            Addresses
          </h2>

          <button
            className="
              h-[42px]
              px-4
              border border-gray-200
              rounded-xl
              flex items-center
              gap-2
              text-sm
              hover:bg-gray-50
              transition-all
              w-fit
            "
          >

            <Plus size={16} />

            Add

          </button>

        </div>

        {/* ADDRESS LIST */}

        {[1, 2].map((item) => (

          <div
            key={item}
            className="
              border border-gray-200
              rounded-2xl
              p-4
              mb-4
              flex flex-col
              sm:flex-row
              sm:items-center
              justify-between
              gap-4
            "
          >

            {/* LEFT */}

            <div className="flex gap-4">

              <div
                className="
                  w-11 h-11
                  rounded-xl
                  bg-[#D9EFE7]
                  flex items-center
                  justify-center
                  shrink-0
                "
              >

                <Home
                  size={18}
                  className="text-[#00775C]"
                />

              </div>

              <div>

                <h3 className="font-semibold">
                  Home
                </h3>

                <p
                  className="
                    text-sm
                    text-gray-500
                    mt-2
                    leading-6
                  "
                >
                  Mumbai, Maharashtra
                  <br />
                  India - 400001
                </p>

              </div>

            </div>

            {/* ACTIONS */}

            <div
              className="
                flex items-center
                gap-2
              "
            >

              {/* EDIT */}

              <button
                className="
                  w-10 h-10
                  border border-gray-200
                  rounded-xl
                  flex items-center
                  justify-center
                  hover:bg-gray-50
                  transition-all
                "
              >

                <Pencil size={16} />

              </button>

              {/* DELETE */}

              <button
                className="
                  w-10 h-10
                  border border-gray-200
                  rounded-xl
                  flex items-center
                  justify-center
                  hover:bg-red-50
                  transition-all
                "
              >

                <Trash2
                  size={16}
                  className="text-red-500"
                />

              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Overview;