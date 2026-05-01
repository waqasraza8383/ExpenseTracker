import { useEffect, useState } from "react"
import ExpenseForm from './component/ExpenseForm'
import ExpenseList from './component/ExpenseList'
import './App.css';
function App() {
  const [expenses, setExpenses] = useState(()=>{
    const saved=localStorage.getItem("expenses");
    return saved ? JSON.parse(saved):[];
    

  });
  useEffect(()=>{
    localStorage.setItem("expenses",JSON.stringify(expenses))

  },[expenses])
  const addExpense = (expense) => {
    setExpenses((prev)=>[...prev,expense])

  }
  const deleteExpanse = (id) => {
   setExpenses((prev)=>prev.filter((item)=>item.id!=id))
  }
  const totalExpense=expenses.reduce((sum,item)=> sum=sum+item.amount,0)

  return (

    <>
      <div className="app-container">
        <h2>❤️Expanse Tracker</h2>
        <ExpenseForm onAddExpanse={addExpense} />

        {/* <h3 className="total">Total Expense Charge: 750 </h3> */}
        <h3>The total Expenses of the cahrges is {totalExpense.toFixed(2)}</h3>
        <ExpenseList expenses={expenses} onDelete={deleteExpanse}/>
      </div>
    </>
  )
}

export default App
