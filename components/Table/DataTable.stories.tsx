import type { Meta, StoryObj } from "@storybook/react";
import DataTable from "./DataTable";
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
} from "@tanstack/react-table";
import { useState } from "react";

// 1. Mock Data Type
type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

const columnHelper = createColumnHelper<Todo>();

const meta: Meta<typeof DataTable> = {
  title: "UI/DataTable",
  component: DataTable,
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof DataTable>;

// 2. The "Template" that handles the Hook logic
const TableWrapper = () => {
  const [data] = useState<Todo[]>([
    { id: "1", text: "Learn Storybook", completed: true },
    { id: "2", text: "Master TanStack Table", completed: false },
    { id: "3", text: "Eat Lunch", completed: false },
  ]);

  const columns = [
    columnHelper.accessor("id", { header: "ID" }),
    columnHelper.accessor("text", { header: "Todo" }),
    columnHelper.accessor("completed", {
      header: "Status",
      cell: (info) => (info.getValue() ? "✅" : "❌"),
    }),
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  // Pass the table instance to our UI component
  return <DataTable table={table} />;
};

export const Default: Story = {
  render: () => <TableWrapper />,
};
