import { useEffect, useState } from "react";
import { fetchTransactions } from "../api/transactions.js";
import {
  Card,
  CardContent,
  DataTable,
  CircularProgress,
} from "@jamsr-ui/react";
import { TransactionColumns } from "../components/TransactionColumns";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await fetchTransactions();
        setTransactions(data);
      } catch (err) {
        setError(err?.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (error) return <p className="text-danger">{error}</p>;

  return (
    <Card className="container mx-auto mt-10 shadow-md">
      <CardContent className="flex items-center justify-center min-h-52">
        {loading ? (
          <CircularProgress />
        ) : (
          <DataTable columns={TransactionColumns} data={transactions} />
        )}
      </CardContent>
    </Card>
  );
}
