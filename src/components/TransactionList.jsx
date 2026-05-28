function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div className="list-container">
      <h2>Transaction History</h2>
      {transactions.length === 0 ? (
        <p>No transactions available</p>
      ) : (
        transactions.map((singleTransaction) => (
          <div
            key={singleTransaction.id}
            className={`transaction ${singleTransaction.type}`}
          >
            <div>
              <h4>{singleTransaction.text}</h4>
              <p>₹ {singleTransaction.amount}</p>
            </div>
            <button onClick={() => deleteTransaction(singleTransaction.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}
export default TransactionList;