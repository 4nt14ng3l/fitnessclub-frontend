import { useMemo } from 'react';
import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import {
  Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material';

export function LibraryTable({ data, fields, onEdit, onDelete, deletingId }) {
  const columns = useMemo(
    () => [
      { accessorKey: 'id', header: 'Id' },
      ...fields.map((f) => ({ accessorKey: f.name, header: f.label })),
      {
        id: 'actions',
        header: 'Action',
        cell: ({ row }) => {
          const item = row.original;
          const isDeleting = deletingId === item.id;
          return (
            <>
              <Button size="small" onClick={() => onEdit(item)}>Edit</Button>
              <Button size="small" color="error" disabled={isDeleting}
                onClick={() => onDelete(item)}>
                {isDeleting ? 'Deleting...' : 'Delete'}
              </Button>
            </>
          );
        },
      },
    ],
    [fields, onEdit, onDelete, deletingId]
  );

  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id}>
              {hg.headers.map((h) => (
                <TableCell key={h.id}>
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}