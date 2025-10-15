import {configureStore} from '@reduxjs/toolkit';
import employeeReducer from '../feature/employee/employeeSlice';

export const store=configureStore({
    reducer:{
        employees:employeeReducer
    }
})