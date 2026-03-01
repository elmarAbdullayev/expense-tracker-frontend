import React, { useEffect, useState } from "react";
import { useAppDispatch } from "../store/hooks"; 
import { useAppSelector } from "../store/hooks";
import { logout } from "../store/slices/authSlice";
import { fetchCategories, addCategory,delCategory,putCategory } from "../store/slices/categorySlice";
import { fetchExp ,createExp,deleteExp,updateExp} from "../store/slices/expenseSlice";
import type {Category,CategoryCreate,CategoryUpdate} from "../types/category"
import type {Expense,ExpenseCreate,ExpenseUpdate} from "../types/expense"
import "../Dashboard.css";

 function Dashboard() {

    const dispatch = useAppDispatch()

    const [category,setCategory] = useState<CategoryCreate>({
        name:"",
        type:""
    })

 const [expense, setExpense] = useState({
    amount: 0,
    description: "",
    category_id: "" 
});
// Für Categories
const [editingCategory, setEditingCategory] = useState<{ id: number; data: CategoryUpdate } | null>(null);

// Für Expenses
const [editingExpense, setEditingExpense] = useState<{ id: number; data: ExpenseUpdate } | null>(null);

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        const {name,value} = e.target
        setCategory((prev) => ({
        ...prev,   
        [name]: value 
  }));
    }

    const handleExpenseChange = (e:React.ChangeEvent<HTMLInputElement>) => {

        const {name,value} = e.target;

        setExpense((prev) => ({
            ...prev,
            [name] :value
        }))
 
    }



useEffect(()=>{
     dispatch(fetchCategories()) 
     dispatch(fetchExp()) 
},[dispatch])

const {loading,categories} = useAppSelector((state)=>state.category)
const {loading:expLoading,expenses} = useAppSelector((state)=>state.expense)

const handleClickCategory =  (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
     dispatch(addCategory(category)).unwrap()
     setCategory({
        name:"",
        type:""
     })
    } catch (error) {
        
    }
}

const handleClickExpense = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const new_expense: ExpenseCreate = {
        amount: Number(expense.amount),  
        description: expense.description,
        date: new Date().toISOString(),
        category_id: Number(expense.category_id) 
    };

    try {
        dispatch(createExp(new_expense)).unwrap();
        setExpense({ amount: 0, description: "", category_id: "" });
    } catch (error) {
        console.error(error);
    }
};

const handleClickDeleteCategory = async (e: React.MouseEvent<HTMLButtonElement>,id:number) => {
        e.preventDefault();
        try {
            await dispatch(delCategory(id)).unwrap();
            dispatch(fetchCategories())
            dispatch(fetchExp())

        } catch (error) {
            console.log(error)
        }
}

const handleClickDeleteExpense = async (e: React.MouseEvent<HTMLButtonElement>,id:number) => {
        e.preventDefault();
        try {
            await dispatch(deleteExp(id)).unwrap();
            dispatch(fetchExp())

        } catch (error) {
            console.log(error)
        }
}

const handleUpdateCategory = async () => {
    if (!editingCategory) return;
    
    try {
        await dispatch(putCategory({
            id: editingCategory.id,
            updateData: editingCategory.data
        })).unwrap();
        
        setEditingCategory(null);  // Close edit mode
        dispatch(fetchCategories());  // Reload
    } catch (error) {
        console.error(error);
    }
};

const handleEditCategory = (cat: Category) => {
    setEditingCategory({
        id: cat.id,
        data: { name: cat.name, type: cat.type }
    });
};

const handleUpdateExpense = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
   if(!editingExpense) return

   try {
     await dispatch(updateExp({id:editingExpense.id,updateData:editingExpense.data})).unwrap()
     setEditingExpense(null)
     dispatch(fetchExp())
   } catch (error) {
     console.log(error)
   }
}

const handleEditExpense = (exp:Expense) => {
     setEditingExpense({
        id:exp.id,
        data:{amount:exp.amount,description:exp.description,date:exp.date,category_id:exp.category_id}
     })
}

  return (

 <div className="container dashboard-wrapper">

    <div className="d-flex justify-content-between align-items-center mt-4 mb-4">
      <h2 className="fw-bold">Dashboard</h2>
      <button className="btn btn-outline-danger" onClick={() => dispatch(logout())}>
        Logout
      </button>
    </div>

    <div className="row g-4">

      {/* CATEGORY FORM */}
      <div className="col-md-6">
        <div className="card shadow-sm p-4">
          <h5 className="mb-3">Create Category</h5>

          <form onSubmit={handleClickCategory}>
            <input
              type="text"
              placeholder="Name"
              name="name"
              className="form-control mb-3"
              onChange={handleChange}
              value={category.name}
              required
            />

            <input
              type="text"
              placeholder="Type"
              name="type"
              className="form-control mb-3"
              onChange={handleChange}
              value={category.type}
              required
            />

            <button type="submit" className="btn btn-primary w-100">
              {loading ? "Loading..." : "Create"}
            </button>
          </form>
        </div>
      </div>

      {/* EXPENSE FORM */}
      <div className="col-md-6">
        <div className="card shadow-sm p-4">
          <h5 className="mb-3">Create Expense</h5>

          <form onSubmit={handleClickExpense}>

            <input
              type="number"
              placeholder="Amount"
              name="amount"
              className="form-control mb-3"
              value={expense.amount}
              onChange={handleExpenseChange}
              required
            />

            <input
              type="text"
              placeholder="Description"
              name="description"
              className="form-control mb-3"
              value={expense.description}
              onChange={handleExpenseChange}
              required
            />

            <select
                title="category_id"
              name="category_id"
              className="form-select mb-3"
              value={expense.category_id}
              onChange={(e) => setExpense({ ...expense, category_id: e.target.value })}
              required
            >
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <button type="submit" className="btn btn-success w-100">
              {expLoading ? "Loading..." : "Create"}
            </button>
          </form>
        </div>
      </div>

    </div>

    {/* LIST SECTION */}
    <div className="row mt-5 g-4">

      {/* CATEGORY LIST */}
      <div className="col-md-6">
        <div className="card shadow-sm p-4">
          <h5 className="mb-3">Categories</h5>

          {categories.map(item => (
            <div key={item.id} className="list-item">

              {editingCategory?.id === item.id ? (
                <div className="d-flex gap-2">
                  <input
                  title="edCategory"
                    className="form-control"
                    value={editingCategory.data.name}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        data: { ...editingCategory.data, name: e.target.value }
                      })
                    }
                  />
                  <button className="btn btn-success btn-sm" onClick={handleUpdateCategory}>
                    Save
                  </button>
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditingCategory(null)}>
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="d-flex justify-content-between align-items-center">
                  <span>{item.name}</span>
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-success btn-sm" onClick={() => handleEditCategory(item)}>
                      Edit
                    </button>
                    <button className="btn btn-outline-danger btn-sm" onClick={(e) => handleClickDeleteCategory(e, item.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
      </div>

      {/* EXPENSE LIST */}
      <div className="col-md-6">
        <div className="card shadow-sm p-4">
          <h5 className="mb-3">Expenses</h5>

          {expenses.map(item => (
            <div key={item.id} className="list-item">

              {item.id === editingExpense?.id ? (
                <div className="d-flex gap-2">
                  <input
                  title="edExpense"
                    type="number"
                    className="form-control"
                    value={editingExpense.data.amount}
                    onChange={(e) =>
                      setEditingExpense({
                        ...editingExpense,
                        data: { ...editingExpense.data, amount: Number(e.target.value) }
                      })
                    }
                  />
                  <button className="btn btn-success btn-sm" onClick={handleUpdateExpense}>
                    Save
                  </button>
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditingExpense(null)}>
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="d-flex justify-content-between align-items-center">
                  <span>{item.amount} €</span>
                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-success btn-sm" onClick={() => handleEditExpense(item)}>
                      Edit
                    </button>
                    <button className="btn btn-outline-danger btn-sm" onClick={(e) => handleClickDeleteExpense(e, item.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
      </div>

    </div>

  </div>



  )
}


export default Dashboard;
