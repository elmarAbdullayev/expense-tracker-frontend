export interface CategoryCreate  {
    name: string
    type: string
}

export interface CategoryUpdate  {
    name?: string
    type?: string
}

export interface CategoryResponse  {
    id: number  
    name: string
    type: string
    user_id: number
    created_at: string
}

export type Category = CategoryResponse;
