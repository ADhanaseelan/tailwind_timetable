import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface StaffProps {
  totalStaff: number;
  departmentData: {
    department: string;
    departmentName: string;
    block: string;
  };
}

const Staff: React.FC<StaffProps> = ({ totalStaff, departmentData }) => {
  const [staffDetails, setStaffDetails] = useState<any[]>([]);

  useEffect(() => {
    const fetchStaffCount = async () => {
      try {
        const response = await fetch(
          `https://localhost:7244/api/StaffData/count/${departmentData.department}`
        );
        const data = await response.json();
        const initialCount = data.count || 0;

        const generated = Array.from({ length: totalStaff }, (_, index) => {
          const id = `${departmentData.department}${initialCount + index + 1}`;
          return {
            staffId: id,
            name: "",
            subject1: "",
            subject2: "",
            subject3: "",
          };
        });

        setStaffDetails(generated);
      } catch (error) {
        console.error("Error fetching count:", error);
        toast.error("❌ Failed to fetch staff count.");
      }
    };

    fetchStaffCount();
  }, [totalStaff, departmentData]);

  const handleInputChange = (index: number, field: string, value: string) => {
    const updated = [...staffDetails];
    updated[index][field] = value;
    setStaffDetails(updated);
  };

  const handleSubmit = async () => {
    const finalData = staffDetails.map((staff) => ({
      staffId: staff.staffId,
      name: staff.name,
      subject1: staff.subject1,
      subject2: staff.subject2,
      subject3: staff.subject3,
      block: departmentData.block,
      department: departmentData.departmentName,
      department_id: departmentData.department,
    }));

    try {
      const response = await fetch("https://localhost:7244/api/StaffData/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(finalData),
      });

      if (response.ok) {
        toast.success("✅ Staff data saved successfully!");
      } else {
        toast.error("❌ Failed to save staff data.");
      }
    } catch (error) {
      console.error("Error during submission:", error);
      toast.error("❌ Something went wrong while saving data.");
    }
  };

  return (
    <div className="w-full px-2 md:px-6">
      <h2 className="text-center text-2xl md:text-3xl font-semibold text-[#003366] my-8">
        Staff Details
      </h2>

      {totalStaff > 0 ? (
        <>
          <div className="overflow-x-auto rounded-lg shadow-md">
            <table className="w-full border border-gray-300">
              <thead>
                <tr className="bg-[#003366] text-white text-lg">
                  <th className="p-3 border border-gray-300">S.No</th>
                  <th className="p-3 border border-gray-300">Staff ID</th>
                  <th className="p-3 border border-gray-300">Staff Name</th>
                  <th className="p-3 border border-gray-300">Subject 1</th>
                  <th className="p-3 border border-gray-300">Subject 2</th>
                  <th className="p-3 border border-gray-300">Subject 3</th>
                </tr>
              </thead>
              <tbody>
                {staffDetails.map((staff, index) => (
                  <tr
                    key={index}
                    className={`${
                      index % 2 === 0 ? "bg-white" : "bg-gray-100"
                    } text-center text-[#003366]`}
                  >
                    <td className="p-2 border">{index + 1}</td>
                    <td className="p-2 border">
                      <input
                        type="text"
                        value={staff.staffId}
                        readOnly
                        className="w-full border rounded-md px-2 py-1 text-center text-gray-700 bg-gray-100"
                      />
                    </td>
                    <td className="p-2 border">
                      <input
                        type="text"
                        value={staff.name}
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            "name",
                            e.target.value.toUpperCase()
                          )
                        }
                        placeholder="Enter Name"
                        className="w-full border rounded-md px-2 py-1 text-center"
                      />
                    </td>
                    <td className="p-2 border">
                      <input
                        type="text"
                        value={staff.subject1}
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            "subject1",
                            e.target.value.toUpperCase()
                          )
                        }
                        placeholder="Subject 1"
                        className="w-full border rounded-md px-2 py-1 text-center"
                      />
                    </td>
                    <td className="p-2 border">
                      <input
                        type="text"
                        value={staff.subject2}
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            "subject2",
                            e.target.value.toUpperCase()
                          )
                        }
                        placeholder="Subject 2"
                        className="w-full border rounded-md px-2 py-1 text-center"
                      />
                    </td>
                    <td className="p-2 border">
                      <input
                        type="text"
                        value={staff.subject3}
                        onChange={(e) =>
                          handleInputChange(
                            index,
                            "subject3",
                            e.target.value.toUpperCase()
                          )
                        }
                        placeholder="Subject 3"
                        className="w-full border rounded-md px-2 py-1 text-center"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-center mt-6">
            <button
              className="px-6 py-2 bg-[#003366] text-white rounded-md text-lg hover:bg-gray-300 hover:text-[#003366] transition-colors"
              onClick={handleSubmit}
            >
              Save
            </button>
          </div>
        </>
      ) : (
        <p className="text-center text-lg text-gray-600 mt-6">
          No staff to display. Please enter a value in Department page.
        </p>
      )}

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </div>
  );
};

export default Staff;
