import React from "react";

import {
  Pencil,
  Trash2,
  Phone,
  CalendarDays,
  Plus,
} from "lucide-react";

function FamilyMembers() {

  const members = [
    {
      id: 1,
      name: "John Williams",
      relation: "Son",
      phone: "+1 (555) 111-1112",
      dob: "3/20/1988",
      initials: "EL",
    },

    {
      id: 2,
      name: "John Williams",
      relation: "Son",
      phone: "+1 (555) 111-1112",
      dob: "3/20/1988",
      initials: "EL",
    },
  ];

  return (
    <div
      className="
        bg-white
        border border-gray-200
        rounded-2xl
        p-4 sm:p-6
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
            text-[20px]
            font-semibold
            text-gray-800
          "
        >
          Family Members
        </h2>

        {/* ADD BUTTON */}

        <button
          className="
            bg-[#1F2937]
            text-white
            h-[42px]
            px-5
            rounded-xl
            text-sm
            flex items-center
            gap-2
            w-fit
            hover:opacity-90
            transition-all
          "
        >

          <Plus size={16} />

          Add Member

        </button>

      </div>

      {/* MEMBERS */}

      <div className="space-y-5">

        {members.map((member) => (

          <div
            key={member.id}
            className="
              bg-[#FAFAFA]
              border border-gray-200
              rounded-2xl
              p-4 sm:p-5
              flex flex-col
              lg:flex-row
              lg:items-center
              justify-between
              gap-5
            "
          >

            {/* LEFT */}

            <div
              className="
                flex flex-col
                sm:flex-row
                sm:items-start
                gap-4
                flex-1
              "
            >

              {/* AVATAR */}

              <div
                className="
                  w-12 h-12
                  rounded-full
                  bg-blue-600
                  text-white
                  flex items-center
                  justify-center
                  font-semibold
                  shrink-0
                "
              >
                {member.initials}
              </div>

              {/* INFO */}

              <div className="flex-1">

                <h3
                  className="
                    font-semibold
                    text-gray-800
                  "
                >
                  {member.name}
                </h3>

                <p
                  className="
                    text-sm
                    text-gray-500
                    mt-1
                  "
                >
                  {member.relation}
                </p>

                {/* PHONE */}

                <div
                  className="
                    flex flex-wrap
                    items-center
                    gap-2
                    mt-3
                  "
                >

                  <Phone
                    size={14}
                    className="text-gray-400"
                  />

                  <p
                    className="
                      text-sm
                      text-gray-500
                    "
                  >
                    {member.phone}
                  </p>

                </div>

                {/* DOB */}

                <div
                  className="
                    flex flex-wrap
                    items-center
                    gap-2
                    mt-2
                  "
                >

                  <CalendarDays
                    size={14}
                    className="text-gray-400"
                  />

                  <p
                    className="
                      text-sm
                      text-gray-500
                    "
                  >
                    {member.dob}
                  </p>

                </div>

              </div>

            </div>

            {/* ACTIONS */}

            <div
              className="
                flex items-center
                gap-3
                lg:ml-auto
              "
            >

              {/* EDIT */}

              <button
                className="
                  w-10 h-10
                  rounded-xl
                  bg-white
                  border border-gray-200
                  flex items-center
                  justify-center
                  hover:bg-gray-50
                  transition-all
                  shadow-sm
                "
              >

                <Pencil
                  size={16}
                  className="text-gray-600"
                />

              </button>

              {/* DELETE */}

              <button
                className="
                  w-10 h-10
                  rounded-xl
                  bg-white
                  border border-gray-200
                  flex items-center
                  justify-center
                  hover:bg-red-50
                  transition-all
                  shadow-sm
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

export default FamilyMembers;