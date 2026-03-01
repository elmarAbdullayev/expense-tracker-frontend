import {createAsyncThunk, createSlice} from "@reduxjs/toolkit"
import type {Category,CategoryCreate,CategoryUpdate} from "../../types"
import { createCategory, getCategories,updateCategory,deleteCategory } from "../../api/categoryApi"

interface CategoryTemp {
categories: Category[]
loading: boolean
error: string | null
}

const initialState: CategoryTemp = {
categories: [],
loading: false,
error: null 
}

export const fetchCategories = createAsyncThunk(
   "categories/fetchAll",
   async () => {
      const data = await getCategories();
      return data;
   }
)

export const addCategory = createAsyncThunk(
    "categories/add",
    async (categoryData: CategoryCreate) => {
        const data = await createCategory(categoryData);
        return data;
    }
);

export const putCategory = createAsyncThunk(
   "categories/update",
    async ({ id, updateData }: { id: number; updateData: CategoryUpdate }) => {
      const data = await updateCategory(id,updateData)
      return data
   }
)

export const delCategory = createAsyncThunk(
   "categories/delete",
   async (id:number) => {
      const data = await deleteCategory(id)
      return data
   }
)

const categorySlice = createSlice({   
   name:"categories",
   initialState,
   reducers:{},
   extraReducers:(builder) => {

      builder
      .addCase(fetchCategories.pending,(state) => {
         state.loading=true;
         state.error=null
      })
      .addCase(fetchCategories.fulfilled,(state,action) => {
         state.loading = false;
         state.categories = action.payload
      })
      .addCase(fetchCategories.rejected,(state,action)=> {
         state.loading=false;
         state.error = action.error.message ?? "Error"
      });

      builder
      .addCase(addCategory.pending,(state)=>{
         state.loading=true;
      })
      .addCase(addCategory.fulfilled,(state,action) => {
         state.loading=false;
         state.categories.push(action.payload)
      })
      .addCase(addCategory.rejected,(state,action)=>{
         state.loading=false;
         state.error = action.error.message ?? "Error"
      });

      builder
      .addCase(putCategory.pending,(state)=>{
         state.loading = true;
      })
      .addCase(putCategory.fulfilled,(state,action) => {
        state.loading =false; 
        const index = state.categories.findIndex(c => c.id === action.payload.id);
         if (index !== -1) {
        state.categories[index] = action.payload;
    }
      })
      .addCase(putCategory.rejected,(state,action) => {
         state.loading = false
         state.error = action.error.message ?? "Error"
      });

      builder
      .addCase(delCategory.pending,(state)=> {
         state.loading = true;
      })
      .addCase(delCategory.fulfilled,(state,action)=> {
         state.loading = false;
         state.categories = state.categories.filter(c => c.id !== action.meta.arg);
      })
      .addCase(delCategory.rejected,(state,action) => {
         state.loading = false;
         state.error = action.error.message ?? "Error"
      })
   }
})

export default categorySlice.reducer
