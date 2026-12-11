"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { axiosSecure } from "@/lib/axiosSecure";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const AdminTransactionsPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const res = await axiosSecure.get("/admin/transactions");
        setTransactions(res.data);
      } catch (err) {
        toast.error("Failed to load transactions");
      } finally {
        setLoading(false);
      }
    };
    loadTransactions();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold">Platform Transactions</h1>
        <p className="text-sm text-stone-500">
          Verified read-only Stripe webhook subscription payment logs.
        </p>
      </div>

      {loading ? (
        <p className="text-stone-500">Loading transactions...</p>
      ) : transactions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-orange-300 dark:border-stone-800 p-12 text-center">
          <p className="font-semibold">No subscription transactions recorded yet.</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-orange-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tx) => (
                <TableRow key={tx._id}>
                  <TableCell>
                    <p className="font-bold text-sm">
                      {tx.vendor?.businessName || tx.vendor?.name || "Vendor"}
                    </p>
                    <p className="text-xs text-stone-500">{tx.vendor?.email}</p>
                  </TableCell>
                  <TableCell className="uppercase font-semibold text-xs">
                    {tx.plan}
                  </TableCell>
                  <TableCell className="font-bold text-green-600">
                    ${Number(tx.amount).toFixed(2)} {tx.currency?.toUpperCase()}
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-green-600 text-white uppercase">
                      {tx.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-stone-500">
                    {new Date(tx.createdAt).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default AdminTransactionsPage;