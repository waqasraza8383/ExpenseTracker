import { useState, useRef } from "react"

function ExpenseForm({ onAddExpanse }) {
    const titleref = useRef();
    const [title, setTitle] = useState("")
    const [amount, setAmount] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title || !amount) {
            return alert("Please Fill all the value")
        }
        const newExpense = {
            id: Date.now(),
            title,
            amount: parseFloat(amount)
        }
        onAddExpanse(newExpense);
        setAmount("");
        setTitle("");
        titleref.current.focus();
    }
    return (
        // ref={titleref}
        <form  action="" className="expanse-form" onSubmit={handleSubmit}>
            <input type="text"  
                name=""
                id=""
                placeholder="Expanse title"
                value={title}
                onChange={(e) => {
                    setTitle(e.target.value
                    )
                }}
                ref={titleref}
            />
            <input type="number" name="" id="" placeholder="Amount" value={amount}
                onChange={(e) => {
                    setAmount(e.target.value)
                }}

            />
            <button type="submit">Add Expense</button>
        </form>
    )
}

export default ExpenseForm