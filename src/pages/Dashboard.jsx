import React, { useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import AddUserModal from "../components/modal/AddUserModal";
import UserTable from "../components/tables/UserTable";

import {
  Users,
  Crown,
  UserX,
  HeartHandshake,
} from "lucide-react";

function Dashboard() {

  // SIDEBAR

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  // MODAL

  const [showModal, setShowModal] =
    useState(false);

  // SEARCH

  const [search, setSearch] =
    useState("");

  // FILTER

  const [statusFilter, setStatusFilter] =
    useState("All");

  // USERS

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Alice Williams",
      email: "alice@gmail.com",
      role: "Patient",
      status: "Active",
      phone: "9876543210",
      prime: true,
    },

    {
      id: 2,
      name: "John Doe",
      email: "john@gmail.com",
      role: "Nurse",
      status: "Inactive",
      phone: "9999999999",
      prime: false,
    },

    {
      id: 3,
      name: "Emma Watson",
      email: "emma@gmail.com",
      role: "Patient",
      status: "Active",
      phone: "8888888888",
      prime: true,
    },
  ]);

  // SEARCH USERS

  const searchedUsers =
    users.filter((user) => {

      return (
        user.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        user.email
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        user.phone.includes(search)
      );
    });

  // FILTER USERS

  const filteredUsers =
    searchedUsers.filter((user) => {

      if (statusFilter === "All")
        return true;

      return (
        user.status === statusFilter
      );
    });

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

      {/* MAIN */}

      <div
  className="
    lg:ml-[300px]
    min-h-screen
    transition-all
    duration-300
  "
>

        {/* TOPBAR */}

        <Topbar
          setSidebarOpen={setSidebarOpen}
        />

        {/* PAGE */}

        <div className="p-4 lg:p-6">

          {/* TABLE */}

          <UserTable
            users={filteredUsers}
            setUsers={setUsers}
            setShowModal={setShowModal}
          />

          {/* MODAL */}

          <AddUserModal
            showModal={showModal}
            setShowModal={setShowModal}
          />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;