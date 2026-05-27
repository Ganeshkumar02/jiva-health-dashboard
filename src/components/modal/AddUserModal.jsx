import React, { useState } from "react";
import { X, ChevronDown, UserPlus } from "lucide-react";

function AddUserModal({
  showModal,
  setShowModal,
}) {
  const [formData, setFormData] =
    useState({
      fullName: "",
      email: "",
      phone: "",
      dob: "",
      gender: "",
      bloodGroup: "",
      area: "",
      pincode: "",
      city: "",
      state: "",
      country: "India",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("User Added Successfully");

    setShowModal(false);
  };

  if (!showModal) return null;

  return (
    <div
      className="
        fixed inset-0 z-50
        bg-black/60 backdrop-blur-sm
        flex items-center justify-center
        p-3 sm:p-5
      "
    >
      {/* MODAL */}

      <div
        className="
          relative
          bg-white
          w-full max-w-5xl
          rounded-[28px]
          shadow-2xl
          overflow-hidden
          max-h-[95vh]
          overflow-y-auto
        "
      >
        {/* HEADER */}

        <div
          className="
            bg-gradient-to-r
            from-[#111827]
            to-[#374151]
            text-white
            px-5 sm:px-8
            py-6
            flex justify-between
            items-start
          "
        >
          <div className="flex gap-4">
            <div
              className="
                h-14 w-14
                rounded-2xl
                bg-white/10
                flex items-center
                justify-center
              "
            >
              <UserPlus size={28} />
            </div>

            <div>
              <h2
                className="
                  text-2xl sm:text-3xl
                  font-bold
                "
              >
                Add New User
              </h2>

              <p
                className="
                  text-gray-200
                  mt-1
                  text-sm sm:text-base
                "
              >
                Create a professional
                user profile
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              setShowModal(false)
            }
            className="
              h-10 w-10
              rounded-full
              bg-white/10
              hover:bg-white/20
              flex items-center
              justify-center
              duration-300
            "
          >
            <X size={22} />
          </button>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="
            p-4 sm:p-6 lg:p-8
            space-y-6
          "
        >
          {/* GRID */}

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              xl:grid-cols-3
              gap-5
            "
          >
            {/* INPUT COMPONENT */}

            {[
              {
                label:
                  "Full Name",
                name:
                  "fullName",
                type:
                  "text",
                placeholder:
                  "John Smith",
              },

              {
                label:
                  "Email",
                name: "email",
                type:
                  "email",
                placeholder:
                  "john@gmail.com",
              },

              {
                label:
                  "Phone",
                name: "phone",
                type:
                  "text",
                placeholder:
                  "+91 9876543210",
              },

              {
                label:
                  "Date of Birth",
                name: "dob",
                type:
                  "text",
                placeholder:
                  "DD/MM/YYYY",
              },

              {
                label:
                  "Pin Code",
                name:
                  "pincode",
                type:
                  "text",
                placeholder:
                  "400001",
              },

              {
                label: "City",
                name: "city",
                type:
                  "text",
                placeholder:
                  "Mumbai",
              },

              {
                label: "State",
                name: "state",
                type:
                  "text",
                placeholder:
                  "Maharashtra",
              },

              {
                label:
                  "Country",
                name:
                  "country",
                type:
                  "text",
                placeholder:
                  "India",
              },
            ].map((field, index) => (
              <div key={index}>
                <label
                  className="
                    text-sm
                    font-semibold
                    text-gray-700
                    mb-2 block
                  "
                >
                  {field.label}
                </label>

                <input
                  type={field.type}
                  name={field.name}
                  value={
                    formData[
                      field.name
                    ]
                  }
                  onChange={
                    handleChange
                  }
                  placeholder={
                    field.placeholder
                  }
                  className="
                    w-full
                    h-[56px]
                    rounded-2xl
                    border border-gray-200
                    bg-gray-50
                    px-4
                    text-sm
                    outline-none
                    transition-all
                    duration-300
                    focus:border-black
                    focus:bg-white
                    focus:ring-4
                    focus:ring-gray-200
                  "
                />
              </div>
            ))}

            {/* GENDER */}

            <div>
              <label
                className="
                  text-sm
                  font-semibold
                  text-gray-700
                  mb-2 block
                "
              >
                Gender
              </label>

              <div className="relative">
                <select
                  name="gender"
                  value={
                    formData.gender
                  }
                  onChange={
                    handleChange
                  }
                  className="
                    w-full
                    h-[56px]
                    rounded-2xl
                    border border-gray-200
                    bg-gray-50
                    px-4
                    appearance-none
                    outline-none
                    focus:border-black
                    focus:bg-white
                    focus:ring-4
                    focus:ring-gray-200
                  "
                >
                  <option value="">
                    Select Gender
                  </option>

                  <option>
                    Male
                  </option>

                  <option>
                    Female
                  </option>

                  <option>
                    Other
                  </option>
                </select>

                <ChevronDown
                  size={18}
                  className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                />
              </div>
            </div>

            {/* BLOOD GROUP */}

            <div>
              <label
                className="
                  text-sm
                  font-semibold
                  text-gray-700
                  mb-2 block
                "
              >
                Blood Group
              </label>

              <div className="relative">
                <select
                  name="bloodGroup"
                  value={
                    formData.bloodGroup
                  }
                  onChange={
                    handleChange
                  }
                  className="
                    w-full
                    h-[56px]
                    rounded-2xl
                    border border-gray-200
                    bg-gray-50
                    px-4
                    appearance-none
                    outline-none
                    focus:border-black
                    focus:bg-white
                    focus:ring-4
                    focus:ring-gray-200
                  "
                >
                  <option value="">
                    Select Group
                  </option>

                  <option>
                    O+
                  </option>

                  <option>
                    A+
                  </option>

                  <option>
                    B+
                  </option>

                  <option>
                    AB+
                  </option>
                </select>

                <ChevronDown
                  size={18}
                  className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                />
              </div>
            </div>
          </div>

          {/* ADDRESS */}

          <div>
            <label
              className="
                text-sm
                font-semibold
                text-gray-700
                mb-2 block
              "
            >
              Address Details
            </label>

            <textarea
              rows="4"
              name="area"
              value={formData.area}
              onChange={
                handleChange
              }
              placeholder="House No, Building Name, Street, Landmark..."
              className="
                w-full
                rounded-2xl
                border border-gray-200
                bg-gray-50
                p-4
                text-sm
                outline-none
                resize-none
                transition-all
                duration-300
                focus:border-black
                focus:bg-white
                focus:ring-4
                focus:ring-gray-200
              "
            />
          </div>

          {/* BUTTONS */}

          <div
            className="
              flex
              flex-col-reverse
              sm:flex-row
              justify-end
              gap-4
              pt-3
            "
          >
            <button
              type="button"
              onClick={() =>
                setShowModal(false)
              }
              className="
                h-[54px]
                px-8
                rounded-2xl
                border border-gray-300
                font-semibold
                hover:bg-gray-100
                duration-300
                w-full sm:w-auto
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              className="
                h-[54px]
                px-8
                rounded-2xl
                bg-gradient-to-r
                from-black
                to-gray-800
                text-white
                font-semibold
                hover:scale-[1.02]
                duration-300
                shadow-lg
                w-full sm:w-auto
              "
            >
              Add User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddUserModal;