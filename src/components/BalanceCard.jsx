function BalanceCard({ balance, pocketMoney, expense }) {
  return (
    <div className="balance-grid">
      <div className="card">
        <h3>Total Balance</h3>
        <p>₹ {balance}</p>
      </div>
      <div className="card pocket-money">
        <h3>Pocket Money</h3>
        <p>₹ {pocketMoney}</p>
      </div>
      <div className="card expense">
        <h3>Total Expense</h3>
        <p>₹ {expense}</p>
      </div>
    </div>
  );
}
export default BalanceCard;