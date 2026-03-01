import {createAsyncThunk, createSlice} from "@reduxjs/toolkit"
import type {Expense} from "../../types"
import {createExpense,getExpenses,updateExpense,deleteExpense} from "../../api/expenseApi"
import type {ExpenseCreate,ExpenseUpdate} from "../../types"



interface ExpenseTemp{
expenses: Expense[]
loading: boolean
error: string | null
}


const initialState : ExpenseTemp = {
    expenses: [],
    loading: false,
    error: null
}

export const fetchExp = createAsyncThunk(
    "expenses/get",
    async () => {
        const data = await getExpenses()
        return data
    }
)

export const createExp = createAsyncThunk(
    "expenses/create",
    async (createData:ExpenseCreate) => {
        const data = await createExpense(createData)
        return data
    }
)

export const updateExp = createAsyncThunk(
    "expenses/update",
    async ({id,updateData}:{id:number,updateData:ExpenseUpdate}) => {
        const data = await updateExpense(id,updateData)
        return data
    }
)

export const deleteExp = createAsyncThunk(
    "expenses/delete",
    async (id:number) => {
        const data = await deleteExpense(id)
        return data
    }
)


const expenseSlice = createSlice({

        name:"expense",
        initialState,
        reducers:{},
        extraReducers:(builder) => {

            builder
            .addCase(fetchExp.pending,(state)=>{
                state.loading=true;
                state.error=null;
            })
            .addCase(fetchExp.fulfilled,(state,action)=>{
                state.loading=false;
                state.expenses = action.payload;
            })
            .addCase(fetchExp.rejected,(state,action)=>{
                state.loading=false;
                state.error= action.error.message ?? "Error"
            })

            builder
            .addCase(createExp.pending,(state)=>{
                state.loading=true;
                state.error=null;
            })
            .addCase(createExp.fulfilled,(state,action)=>{
                state.loading=false;
                state.expenses.push(action.payload)
            })
            .addCase(createExp.rejected,(state,action)=>{
                state.loading=false;
                state.error= action.error.message ?? "Error"
            })

            builder
            .addCase(updateExp.pending,(state)=>{
                state.loading=true;
                state.error=null;
            })
            .addCase(updateExp.fulfilled,(state,action)=>{
                state.loading=false;
                const expense = state.expenses.findIndex(c => c.id === action.payload.id)
                if (expense !== -1){
                    state.expenses[expense] = action.payload
                }
            })
            .addCase(updateExp.rejected,(state,action)=>{
                state.loading=false;
                state.error= action.error.message ?? "Error"
            })

            builder
            .addCase(deleteExp.pending,(state)=>{
                state.loading=true;
                state.error=null;
            })
            .addCase(deleteExp.fulfilled,(state,action)=>{
                state.loading=false;
                state.expenses = state.expenses.filter(c => c.id !== action.meta.arg)
            })
            .addCase(deleteExp.rejected,(state,action)=>{
                state.loading=false;
                state.error= action.error.message ?? "Error"
            })


        }


})


export default expenseSlice.reducer;