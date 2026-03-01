import type {CategoryCreate,CategoryUpdate} from "../types/category";
import apiClient from "./client";



export const getCategories = async () => {
  try
   {

     const response = await apiClient.get("/categories/")
     return response.data

   } catch (error) {
        console.error("Fehler beim Abrufen der Kategorien:", error);
        throw error;
   }      
}

export const createCategory = async (data: CategoryCreate) => {
     try {
          const response = await apiClient.post("/categories/",data)
          return response.data
     } catch (error) {
          throw error
     }
}

export const updateCategory = async (id: number, data: CategoryUpdate) => {

    try {
        const response = await apiClient.put(`/categories/${id}/`, data);
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const deleteCategory =  async (id: number) => {
     try {
          const response = await apiClient.delete(`/categories/${id}`)
          return response.data
     } catch (error) {
          throw error
     }
}


