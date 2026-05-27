import React from "react";

import {
  CreditCard,
} from "lucide-react";

function Payments() {

  const payments = [
    {
      id: 1,
      title: "Consultation Fee",
      medicine:
        "Paracetamol 500mg - 30 tablets",
      date: "March 28, 2026",
      amount: "₹ 150.00",
      status: "Completed",
    },

    {
      id: 2,
      title: "Lab Test",
      medicine:
        "Paracetamol 500mg - 30 capsules",
      date: "March 28, 2026",
      amount: "₹ 80.00",
      status: "Completed",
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
        Payment History
      </h2>

      {/* PAYMENT LIST */}

      <div className="space-y-5">

        {payments.map((payment) => (

          <div
            key={payment.id}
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

                <CreditCard
                  size={18}
                  className="text-[#00A651]"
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
                    {payment.title}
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
                    {payment.status}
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
                  {payment.medicine}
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
                    {payment.date}
                  </p>

                  <p
                    className="
                      text-[13px]
                      font-medium
                      text-gray-700
                    "
                  >
                    ₹250.00
                  </p>

                </div>

              </div>

            </div>

            {/* RIGHT AMOUNT */}

            <div
              className="
                text-[24px]
                font-semibold
                text-gray-800
                lg:ml-auto
                shrink-0
              "
            >
              {payment.amount}
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Payments;