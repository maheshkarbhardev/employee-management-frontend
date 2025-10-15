import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createEmployeeAPI, deleteEmployeeAPI, fetchEmployeeByIdAPI, fetchEmployeesAPI, updateEmployeeAPI } from "../../services/employeeAPI";

const initialState = {
items: [], // list of employees
selectedEmployee: null,
status: null,
error: null,
};

export const fetchEmployees=createAsyncThunk("employees/fetchEmployees",async()=>{
    const res=await fetchEmployeesAPI();
    return res;
});

export const fetchEmployeeById=createAsyncThunk("employees/fetchEmployeeById",async(id)=>{
    const res=await fetchEmployeeByIdAPI(id);
    return res;
});


export const createEmployee = createAsyncThunk(
  "employees/createEmployee",
  async (formData) => {
    const res = await createEmployeeAPI(formData);
    return res;
  }
);

export const updateEmployee=createAsyncThunk("employees/updateEmployee",async({id,formData})=>{
    const res=await updateEmployeeAPI(id,formData);
    return res;
});

export const deleteEmployee=createAsyncThunk("employees/deleteEmployee",async(id)=>{
    await deleteEmployeeAPI(id);
    return id;
});

const employeeSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    clearSelectedEmployee(state){
        state.selectedEmployee=null;
    }
  },

  extraReducers: (builder) => {
    builder
    .addCase(fetchEmployees.fulfilled,(state,action)=>{
        state.items=action.payload;
    })
    .addCase(fetchEmployeeById.fulfilled,(state,action)=>{
        state.selectedEmployee=action.payload;
    })
    .addCase(createEmployee.fulfilled,(state,action)=>{
        state.items.push(action.payload);
        state.status="Success";
    })
    .addCase(updateEmployee.fulfilled,(state,action)=>{
        const index=state.items.findIndex((p)=> p.id === action.payload.id);

        if(index!== -1){
            state.items[index]=action.payload;
        }

        if(state.selectedEmployee && state.selectedEmployee.id === action.payload.id){
            state.selectedEmployee = action.payload;
        }
    })
    .addCase(deleteEmployee.fulfilled,(state,action)=>{
        state.items=state.items.filter((p)=> p.id !== action.payload);

        if(state.selectedEmployee && state.selectedEmployee.id === action.payload){
            state.selectedEmployee=null;
        }
    })
  },
});

export const { clearSelectedEmployee } = employeeSlice.actions;
export default employeeSlice.reducer;
