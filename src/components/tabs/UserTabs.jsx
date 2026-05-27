import React, { useState } from "react";

import Overview from "./Overview";
import Orders from "./Orders";
import Payments from "./Payments";
import FamilyMembers from "./FamilyMembers";

function UserTabs() {

  const [activeTab, setActiveTab] =
    useState("overview");

  return (
    <div className="mt-6">

      {/* TABS */}

      <div
        className="
          flex flex-wrap
          items-center
          gap-3
          border-b border-gray-200
          pb-4
          overflow-x-auto
        "
      >

        {/* OVERVIEW */}

        <button
          onClick={() =>
            setActiveTab("overview")
          }
          className={`
            h-[42px]
            px-5
            rounded-xl
            text-sm
            font-medium
            whitespace-nowrap
            transition-all
            border

            ${
              activeTab === "overview"
                ? "bg-[#00775C] text-white border-[#00775C]"
                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
            }
          `}
        >
          Overview
        </button>

        {/* ORDERS */}

        <button
          onClick={() =>
            setActiveTab("orders")
          }
          className={`
            h-[42px]
            px-5
            rounded-xl
            text-sm
            font-medium
            whitespace-nowrap
            transition-all
            border

            ${
              activeTab === "orders"
                ? "bg-[#00775C] text-white border-[#00775C]"
                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
            }
          `}
        >
          Orders
        </button>

        {/* PAYMENTS */}

        <button
          onClick={() =>
            setActiveTab("payments")
          }
          className={`
            h-[42px]
            px-5
            rounded-xl
            text-sm
            font-medium
            whitespace-nowrap
            transition-all
            border

            ${
              activeTab === "payments"
                ? "bg-[#00775C] text-white border-[#00775C]"
                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
            }
          `}
        >
          Payments
        </button>

        {/* FAMILY */}

        <button
          onClick={() =>
            setActiveTab("family")
          }
          className={`
            h-[42px]
            px-5
            rounded-xl
            text-sm
            font-medium
            whitespace-nowrap
            transition-all
            border

            ${
              activeTab === "family"
                ? "bg-[#00775C] text-white border-[#00775C]"
                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
            }
          `}
        >
          Family Members
        </button>

      </div>

      {/* CONTENT */}

      <div className="mt-6">

        {activeTab === "overview" && (
          <Overview />
        )}

        {activeTab === "orders" && (
          <Orders />
        )}

        {activeTab === "payments" && (
          <Payments />
        )}

        {activeTab === "family" && (
          <FamilyMembers />
        )}

      </div>

    </div>
  );
}

export default UserTabs;