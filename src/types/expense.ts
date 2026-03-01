export interface ExpenseCreate {
    amount: number
    description:string
    date: string
    category_id: number
}

export interface ExpenseUpdate  {
    amount?: number
    description?: string
    date?: string
    category_id?: number
}

export interface ExpenseResponse  {
    id: number  
    amount: number  
    description: string
    date: string
    category_id: number
    user_id: number
    created_at: string
}

export type Expense = ExpenseResponse;
