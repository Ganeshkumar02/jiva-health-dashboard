import React from "react";

import {
  PackageCheck,
  ChevronDown,
  Trash2,
} from "lucide-react";

function Orders() {

  const orders = [
    {
      id: 1,
      medicine:
        "Paracetamol 500mg - 30 tablets",
      date: "March 28, 2026",
      amount: "₹250.00",
      status: "Delivered",
    },

    {
      id: 2,
      medicine:
        "Paracetamol 500mg - 30 capsules",
      date: "March 28, 2026",
      amount: "₹250.00",
      status: "Your order",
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

      {/* TITLE */}

      <h2
        className="
          text-[20px]
          font-semibold
          text-gray-800
          mb-6
        "
      >
        Order History
      </h2>

      {/* ORDER LIST */}

      <div className="space-y-5">

        {orders.map((order) => (

          <div
            key={order.id}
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

              {/* ICON */}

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

                <PackageCheck
                  size={18}
                  className="text-[#00775C]"
                />

              </div>

              {/* CONTENT */}

              <div className="flex-1">

                {/* TOP */}

                <div
                  className="
                    flex flex-wrap
                    items-center
                    gap-2
                  "
                >

                  <h3
                    className="
                      font-semibold
                      text-gray-800
                    "
                  >
                    Order #{order.id}
                  </h3>

                  <span
                    className="
                      bg-green-100
                      text-green-600
                      text-[11px]
                      px-2 py-[3px]
                      rounded-full
                    "
                  >
                    {order.status}
                  </span>

                </div>

                {/* MEDICINE */}

                <p
                  className="
                    text-sm
                    text-gray-500
                    mt-2
                    leading-6
                  "
                >
                  {order.medicine}
                </p>

                {/* DATE + PRICE */}

                <div
                  className="
                    flex flex-wrap
                    items-center
                    gap-4
                    mt-3
                  "
                >

                  <p
                    className="
                      text-[13px]
                      text-gray-400
                    "
                  >
                    {order.date}
                  </p>

                  <p
                    className="
                      text-[13px]
                      font-medium
                      text-gray-700
                    "
                  >
                    {order.amount}
                  </p>

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div
              className="
                flex flex-wrap
                items-center
                gap-3
                lg:ml-auto
              "
            >

              {/* STATUS */}

              <button
                className="
                  h-[42px]
                  px-4
                  bg-white
                  border border-gray-200
                  rounded-xl
                  text-sm
                  flex items-center
                  gap-3
                  shadow-sm
                  hover:bg-gray-50
                  transition-all
                "
              >

                {order.status}

                <ChevronDown size={15} />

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

export default Orders;