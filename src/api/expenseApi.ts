import type {ExpenseCreate,ExpenseUpdate} from "../types/expense";
import apiClient from "./client";



export const getExpenses = async () => {
  try
   {
     const response = await apiClient.get("/expenses/")
     return response.data
   } catch (error) {
        console.error("Fehler beim Abrufen der Expenses:", error);
        throw error;
   }      
}

export const createExpense = async (data: ExpenseCreate) => {
     try {
          const response = await apiClient.post("/expenses/",data)
          return response.data
     } catch (error) {
          throw error
     }
}

export const updateExpense = async (id: number, data: ExpenseUpdate) => {

    try {
        const response = await apiClient.put(`/expenses/${id}/`, data);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const deleteExpense =  async (id: number) => {
     try {
          const response = await apiClient.delete(`/expenses/${id}`)
          return response.data
     } catch (error) {
          throw error
     }
}


