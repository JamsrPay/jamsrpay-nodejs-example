"use client";

import { Chip } from "@jamsr-ui/react";

export const TransactionColumns = [
  {
    accessorKey: "id",
    header: "Invoice Id",
  },
  {
    accessorKey: "amount",
    header: "Amount",
    accessorFn: (row) => `${row.amount} USD`,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row: { original } }) => {
      const { status } = original;
      return (
        <Chip
          size="sm"
          color={
            (status === "COMPLETED" && "success") ||
            (status === "PENDING" && "warning") ||
            "danger"
          }
        >
          {status}{" "}
        </Chip>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
    accessorFn: (row) => new Date(row.createdAt).toUTCString(),
  },
  {
    accessorKey: "updatedAt",
    header: "Last Processed",
    accessorFn: (row) => new Date(row.createdAt).toUTCString(),
  },
];
