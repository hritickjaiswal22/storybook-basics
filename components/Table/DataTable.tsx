import { Table as MantineTable, Button, Text } from "@mantine/core";
import { Table, flexRender } from "@tanstack/react-table";

interface DataTableProps<T> {
  table: Table<T>;
}

function DataTable<T>({ table }: DataTableProps<T>) {
  return (
    <MantineTable.ScrollContainer minWidth={600}>
      <MantineTable striped highlightOnHover withTableBorder withColumnBorders>
        <MantineTable.Thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <MantineTable.Tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <MantineTable.Th key={header.id} colSpan={header.colSpan}>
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
                  </MantineTable.Th>
                );
              })}
            </MantineTable.Tr>
          ))}
        </MantineTable.Thead>
        <MantineTable.Tbody>
          {table.getRowModel().rows.map((row) => {
            return (
              <MantineTable.Tr key={row.id}>
                {row.getVisibleCells().map((cell) => {
                  return (
                    <MantineTable.Td key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </MantineTable.Td>
                  );
                })}
              </MantineTable.Tr>
            );
          })}
        </MantineTable.Tbody>
      </MantineTable>
    </MantineTable.ScrollContainer>
  );
}

export default DataTable;
