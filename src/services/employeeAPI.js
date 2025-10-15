import axios from "axios";

//to create employee
export const createEmployeeAPI = async (formData) => {
  const res = await axios.post("http://localhost:5000/api/employee/createEmployee", formData);
  return res.data;
};

//to fetch all employees
export const fetchEmployeesAPI = async () => {
  const res = await axios.get("http://localhost:5000/api/employee/getAllEmployees");
  return res.data;
};

//to fetch single employee by Id
export const fetchEmployeeByIdAPI = async (id) => {
  const res = await axios.get(`http://localhost:5000/api/employee/getEmployeeById/${id}`);
  return res.data;
};

//to update employee and fetch updated employee
export const updateEmployeeAPI = async (id, formData) => {
  await axios.put(`http://localhost:5000/api/employee/updateEmployee/${id}`, formData); //update api call

  //fetch and return updated employees
  const res = await axios.get(`http://localhost:5000/api/employee/getEmployeeById/${id}`);
  return res.data;
};

//to delete employee by Id
export const deleteEmployeeAPI=async(id)=>{
    const res=await axios.delete(`http://localhost:5000/api/employee/deleteEmployee/${id}`);
    return {id};
}