"use client";

import { mockTodos, type Todo } from "../../mocks/handlers/index";

import {
  Column,
  ColumnDef,
  PaginationState,
  Table,
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  SortingState,
} from "@tanstack/react-table";
import { useCallback, useEffect, useMemo, useState } from "react";

const columnHelper = createColumnHelper<Todo>();

export default function TablePage() {
  const [data, setData] = useState<Array<Todo>>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [refreshCount, setRefreshCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const pagination = useMemo(
    () => ({
      pageIndex,
      pageSize,
    }),
    [pageIndex, pageSize],
  );

  const columns = useMemo<ColumnDef<Todo>[]>(
    () => [
      {
        accessorKey: "id",
        header: () => "Id",
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "text",
        header: () => "Todo",
        footer: (props) => props.column.id,
      },
      {
        accessorKey: "completed",
        header: () => "Completed",
        footer: (props) => props.column.id,
        enableSorting: false,
        cell: (info) => (info.getValue() ? "✅" : "❌"),
      },
      {
        // We use 'id' as a unique identifier for this column since
        // it doesn't map to a specific piece of data in our Todo object.
        id: "actions",
        header: "Actions",
        enableSorting: false,
        cell: ({ row }) => {
          const todo = row.original; // Access the full Todo object

          return (
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => handleToggle(todo)}>
                {todo.completed ? "Undo" : "Done"}
              </button>

              <button onClick={() => handleDelete(todo.id)}>Delete</button>
            </div>
          );
        },
      },
    ],
    [totalCount, pagination],
  );

  const table = useReactTable({
    columns,
    data: data ?? [],
    getCoreRowModel: getCoreRowModel(),
    // getSortedRowModel: getSortedRowModel(),
    // getFilteredRowModel: getFilteredRowModel(),
    // getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    pageCount: Math.ceil((totalCount ?? 0) / pageSize),
    manualPagination: true, // IMPORTANT: Disables client-side pagination logic
    onSortingChange: setSorting,
    manualSorting: true, // Tells TanStack: "Don't sort the data locally"
    state: {
      sorting,
      pagination,
    },
  });

  const handleToggle = async (todo: Todo) => {
    try {
      const newStatus = !todo.completed;

      const response = await fetch(`/api/tasks/${todo.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: newStatus }),
      });

      if (response.ok) {
        setRefreshCount((prev) => prev + 1);
      }
    } catch (error) {
      console.error(error);
    }
    console.log(todo);
  };

  const handleDelete = useCallback(
    async (id: string) => {
      try {
        const response = await fetch(`/api/tasks/${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          setRefreshCount((prev) => prev + 1);
        }
      } catch (error) {
        console.error("Error deleting todo:", error);
      } finally {
        const newTotalCount = totalCount - 1;
        const newMaxIndex = Math.max(
          0,
          Math.ceil(newTotalCount / pageSize) - 1,
        );

        if (pagination.pageIndex > newMaxIndex) {
          setPagination((prev) => {
            return {
              ...prev,
              pageIndex: newMaxIndex,
            };
          });
        }
      }
    },
    [totalCount, pagination],
  );

  const loadTodos = async (showLoading = false) => {
    try {
      if (showLoading) setLoading(true);

      let url = `/api/tasks?pageIndex=${pagination.pageIndex}&pageSize=${pagination.pageSize}`;

      if (sorting.length > 0) {
        url = `${url}&sortBy=${sorting[0]?.id}&sortDesc=${sorting[0]?.desc}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      setData(data?.data);
      setTotalCount(data?.total);
    } catch (error) {
      console.error("Failed to fetch todos:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, [pagination, sorting, refreshCount]);

  return (
    <div className="p-2">
      <div className="h-2" />
      <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <th key={header.id} colSpan={header.colSpan}>
                    <div
                      {...{
                        className: header.column.getCanSort()
                          ? "cursor-pointer select-none"
                          : "",
                        onClick: header.column.getToggleSortingHandler(),
                      }}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                      {{
                        asc: " 🔼",
                        desc: " 🔽",
                      }[header.column.getIsSorted() as string] ?? null}
                    </div>
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => {
            return (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => {
                  return (
                    <td key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="pagination-controls">
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </button>
        <span>
          Page {table.getState().pagination.pageIndex + 1} of{" "}
          {table.getPageCount()}
        </span>
        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </button>
      </div>
    </div>
  );
}
