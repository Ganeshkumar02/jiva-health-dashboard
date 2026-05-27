import React, { useState } from "react";

import {
  Eye,
  Pencil,
  Search,
  Filter,
  Crown,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { users } from "../../data/users";

function UserTable({ setShowModal }) {

  const navigate = useNavigate();

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("All");

  const filteredUsers =
    users.filter((user) => {

      const matchesSearch =
        user.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        user.email
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        status === "All"
          ? true
          : user.status === status;

      return (
        matchesSearch &&
        matchesStatus
      );
    });

  return (
    <div className="mt-6">

      {/* HEADER */}

      <div
        className="
          flex flex-col
          lg:flex-row
          justify-between
          gap-5
          mb-6
        "
      >

        {/* LEFT */}

        <div>

          <h1
            className="
              text-3xl
              lg:text-4xl
              font-bold
              text-gray-900
            "
          >
            User Management
          </h1>

          <p
            className="
              text-gray-500
              mt-2
              text-sm
              lg:text-base
            "
          >
            Manage user accounts and
            permissions
          </p>

        </div>

        {/* ADD USER */}

        <button
          onClick={() =>
            setShowModal(true)
          }
          className="
            h-[50px]
            px-5
            bg-[#1E2A32]
            text-white
            rounded-xl
            flex items-center
            gap-2
            w-full sm:w-fit
            justify-center
            hover:opacity-90
            transition-all
          "
        >

          <span className="text-xl">
            +
          </span>

          Add User

        </button>

      </div>

      {/* CARDS */}

      <div
        className="
          grid grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4
          gap-5
          mb-6
        "
      >

        {/* CARD 1 */}

        <div
          className="
            bg-white
            border border-gray-200
            rounded-2xl
            p-5
            shadow-sm
          "
        >

          <p
            className="
              text-gray-400
              text-sm
            "
          >
            Total User
          </p>

          <h2
            className="
              text-4xl
              font-bold
              mt-3
            "
          >
            6
          </h2>

        </div>

        {/* CARD 2 */}

        <div
          className="
            bg-white
            border border-gray-200
            rounded-2xl
            p-5
            shadow-sm
          "
        >

          <p
            className="
              text-gray-400
              text-sm
            "
          >
            Prime User
          </p>

          <h2
            className="
              text-4xl
              font-bold
              text-[#00A63E]
              mt-3
            "
          >
            5
          </h2>

        </div>

        {/* CARD 3 */}

        <div
          className="
            bg-white
            border border-gray-200
            rounded-2xl
            p-5
            shadow-sm
          "
        >

          <p
            className="
              text-gray-400
              text-sm
            "
          >
            Non-Prime User
          </p>

          <h2
            className="
              text-4xl
              font-bold
              text-[#00A63E]
              mt-3
            "
          >
            10
          </h2>

        </div>

        {/* CARD 4 */}

        <div
          className="
            bg-white
            border border-gray-200
            rounded-2xl
            p-5
            shadow-sm
          "
        >

          <p
            className="
              text-gray-400
              text-sm
            "
          >
            Total Family members
          </p>

          <h2
            className="
              text-4xl
              font-bold
              text-[#00A63E]
              mt-3
            "
          >
            49
          </h2>

        </div>

      </div>

      {/* SEARCH + FILTER */}

      <div
        className="
          flex flex-col
          lg:flex-row
          gap-4
          mb-6
        "
      >

        {/* SEARCH */}

        <div
          className="
            flex-1
            h-[55px]
            bg-white
            border border-gray-200
            rounded-xl
            px-4
            shadow-sm
            flex items-center
            gap-3
          "
        >

          <Search
            size={18}
            className="text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by patient, doctor, or specialty..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              flex-1
              outline-none
              bg-transparent
              text-sm
            "
          />

        </div>

        {/* FILTER */}

        <div
          className="
            w-full
            lg:w-[200px]
            h-[55px]
            bg-white
            border border-gray-200
            rounded-xl
            px-4
            shadow-sm
            flex items-center
            gap-3
          "
        >

          <Filter
            size={18}
            className="text-gray-400"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value
              )
            }
            className="
              flex-1
              outline-none
              bg-transparent
              text-sm
            "
          >

            <option>
              All
            </option>

            <option>
              Active
            </option>

            <option>
              Inactive
            </option>

          </select>

        </div>

      </div>

      {/* USER LIST */}

      <div className="space-y-5">

        {filteredUsers.map((user) => (

          <div
            key={user.id}
            className="
              bg-white
              border border-gray-200
              rounded-3xl
              p-5
              shadow-sm
              flex flex-col
              xl:flex-row
              xl:items-center
              justify-between
              gap-6
              w-full
            "
          >

            {/* LEFT */}

            <div
              className="
                flex flex-col
                md:flex-row
                flex-wrap
                gap-6
                flex-1
              "
            >

              {/* USER */}

              <div className="flex gap-4">

                {/* AVATAR */}

                <div
                  className="
                    w-14 h-14
                    rounded-full
                    bg-[#2563EB]
                    text-white
                    flex items-center
                    justify-center
                    font-semibold
                    text-lg
                    shrink-0
                  "
                >
                  {user.name
                    .slice(0, 2)
                    .toUpperCase()}
                </div>

                {/* INFO */}

                <div>

                  <h2
                    className="
                      text-xl
                      font-semibold
                      text-gray-900
                    "
                  >
                    {user.name}
                  </h2>

                  {/* TAGS */}

                  <div
                    className="
                      flex flex-wrap
                      gap-2
                      mt-2
                    "
                  >

                    <span
                      className="
                        bg-gray-100
                        text-xs
                        px-3 py-1
                        rounded-full
                      "
                    >
                      {user.role}
                    </span>

                    <span
                      className={`
                        text-xs
                        px-3 py-1
                        rounded-full

                        ${
                          user.status ===
                          "Active"
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-500"
                        }
                      `}
                    >
                      {user.status}
                    </span>

                  </div>

                  {/* USER TYPE */}

                  <span
                    className="
                      bg-gray-100
                      text-xs
                      px-3 py-1
                      rounded-full
                      inline-block
                      mt-2
                    "
                  >
                    Normal User
                  </span>

                </div>

              </div>

              {/* EMAIL */}

              <div>

                <p
                  className="
                    text-gray-600
                    text-sm
                  "
                >
                  {user.email}
                </p>

                <p
                  className="
                    text-gray-500
                    mt-2
                    text-sm
                  "
                >
                  +1 (555) 555-5555
                </p>

              </div>

              {/* JOINED */}

              <div>

                <p
                  className="
                    text-gray-400
                    text-sm
                  "
                >
                  Joined
                </p>

                <h3
                  className="
                    font-semibold
                    mt-1
                  "
                >
                  2025-07-18
                </h3>

                <p
                  className="
                    text-gray-400
                    mt-2
                    text-sm
                  "
                >
                  Last: 2026-03-21
                </p>

              </div>

              {/* APPOINTMENTS */}

              <div>

                <p
                  className="
                    text-gray-400
                    text-sm
                  "
                >
                  Appointments
                </p>

                <h2
                  className="
                    text-4xl
                    font-bold
                    text-[#2563EB]
                    mt-1
                  "
                >
                  8
                </h2>

              </div>

            </div>

            {/* ACTIONS */}

            <div
              className="
                flex flex-wrap
                items-center
                gap-3
                xl:justify-end
                xl:min-w-fit
              "
            >

              {/* PRIME */}

              <button
                className="
                  bg-[#F59E0B]
                  text-white
                  h-[45px]
                  px-4
                  rounded-xl
                  flex items-center
                  gap-2
                  hover:opacity-90
                  transition-all
                "
              >

                <Crown size={16} />

                Upgrade to Prime

              </button>

              {/* VIEW */}

              <button
                onClick={() =>
                  navigate(
                    `/user-details/${user.id}`,
                    {
                      state: { user },
                    }
                  )
                }
                className="
                  border border-gray-200
                  h-[45px]
                  px-4
                  rounded-xl
                  flex items-center
                  gap-2
                  hover:bg-gray-50
                  transition-all
                "
              >

                <Eye size={16} />

                View

              </button>

              {/* EDIT */}

              <button
                className="
                  border border-gray-200
                  h-[45px]
                  px-4
                  rounded-xl
                  flex items-center
                  gap-2
                  hover:bg-gray-50
                  transition-all
                "
              >

                <Pencil size={16} />

                Edit

              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default UserTable;