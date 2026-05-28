import { useState } from "react";
function TransactionForm({ addTransaction }) {
  const [description, setDescription] = useState("");
  const [money, setMoney] = useState("");
  const [transactionType, setTransactionType] = useState("pocket-money");
  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (!description || !money) return;
    const transactionObject = {
      id: Date.now(),
      text: description,
      amount: money,
      type: transactionType,
    };
    addTransaction(transactionObject);
    setDescription("");
    setMoney("");
    setTransactionType("pocket-money");
  };
  return (
    <form className="form" onSubmit={handleFormSubmit}>
      <input
        type="text"
        placeholder="Enter description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <input
        type="number"
        placeholder="Enter amount"
        value={money}
        onChange={(event) => setMoney(event.target.value)}
      />
      <select
        value={transactionType}
        onChange={(event) => setTransactionType(event.target.value)}
      >
        <option value="pocket-money">Pocket Money</option>
        <option value="expense">Expense</option>
      </select>
      <button type="submit">Add Transaction</button>
    </form>
  );
}
export default TransactionForm;