import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import BalanceCard from "./components/BalanceCard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
function App() {
  const [transactionData, setTransactionData] = useState(() => {
    const storedData = localStorage.getItem("financeData");
    if (storedData) {
      return JSON.parse(storedData);
    } else {
      return [];
    }
  });
  const [isDarkMode, setIsDarkMode] = useState(false);
  useEffect(() => {
    localStorage.setItem("financeData", JSON.stringify(transactionData));
  }, [transactionData]);
  const handleAddTransaction = (newEntry) => {
    setTransactionData([newEntry, ...transactionData]);
  };
  const handleDeleteTransaction = (id) => {
    const updatedList = transactionData.filter(
      (singleItem) => singleItem.id !== id
    );
    setTransactionData(updatedList);
  };
  const totalPocketMoney = transactionData
    .filter((singleItem) => singleItem.type === "pocket-money")
    .reduce((total, currentItem) => total + Number(currentItem.amount), 0);
  const totalExpense = transactionData
    .filter((singleItem) => singleItem.type === "expense")
    .reduce((total, currentItem) => total + Number(currentItem.amount), 0);
  const currentBalance = totalPocketMoney - totalExpense;
  return (
    <div className={isDarkMode ? "app dark" : "app"}>
      <Header darkMode={isDarkMode} setDarkMode={setIsDarkMode} />
      <div className="container">
        <BalanceCard
          balance={currentBalance}
          pocketMoney={totalPocketMoney}
          expense={totalExpense}
        />
        <TransactionForm addTransaction={handleAddTransaction} />
        <TransactionList
          transactions={transactionData}
          deleteTransaction={handleDeleteTransaction}
        />
      </div>
    </div>
  );
}
export default App;