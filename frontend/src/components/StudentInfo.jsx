import React from "react";
import Students from "../constants/studentData.json";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  getPaginationRowModel,
  createColumnHelper,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Search,
} from "lucide-react";

const columnHelper = createColumnHelper();
const defaultData = [...Students];

const columns = [
  {
    header: "Full Name",
    footer: (props) => props.column.id,
    columns: [
      columnHelper.accessor("name.first", {
        id: "First Name",
        header: "First Name",
        
      }),
      columnHelper.accessor("name.last", {
        id: "Last Name",
        header: "Last Name",
       
      }),
    ],
  },
  columnHelper.accessor("email", { header: "Email" }),
  {
    header: "Phone Number",
    footer: (props) => props.column.id,
    columns: [
      columnHelper.accessor("phone.primary", {
        id: "Primary Phone",
        header: "Primary Phone",
      }),
      columnHelper.accessor("phone.secondary", {
        id: "Secondary Phone",
        header: "Secondary Phone",
      }),
    ],
  },
  {
    header: "Address",
    footer: (props) => props.column.id,
    columns: [
      columnHelper.accessor("address.city", { id: "City", header: "City" }),
      columnHelper.accessor("address.state", { id: "State", header: "State" }),
      columnHelper.accessor("address.country", {
        id: "Country",
        header: "Country",
      }),
    ],
  },
];

export default function StudentInfo() {
  const [data, setData] = React.useState(defaultData);
  const [sorting, setSorting] = React.useState([]);
  const [search, setSearch] = React.useState("");
  const[pinnedColumns , setPinnedColumns]= React.useState([])

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter: search,
      columnPinning: {
       
        left: pinnedColumns
      },
    },
    initialState: { pagination: { pageSize: 5 } },
    getCoreRowModel: getCoreRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onGlobalFilterChange: setSearch,
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="flex flex-col min-h-screen max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold mb-6 text-center">
        Student Information
      </h1>

      {/* Search Box */}
      <div className="mb-4 relative">
        <input
          value={search ?? ""}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Here"
          className="w-full pl-10 pr-4 py-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
        />
        <Search
          className="absolute left-3 top-5.5 -translate-y-1/2 text-gray-400 hover:text-green-700 hover:scale-130 transition-transform duration-200"
          size={18}
        />
      </div>

      {/* Table */}
      <div className="mb-4 flex space-x-2">
  {table.getAllLeafColumns().map((col) => (
    <button
      key={col.id}
      className={`px-2 py-1 border rounded hover:border-2 hover:border-green-800 hover:bg-green-200 hover:scale-105 hover:cursor-pointer
         ${
        pinnedColumns.includes(col.id) ? "bg-green-200" : "bg-gray-100"
      }`}
      onClick={() => {
        setPinnedColumns((prev) =>
          prev.includes(col.id)
            ? prev.filter((c) => c !== col.id) // unpin
            : [...prev, col.id] // pin
        );
      }}
    >
      {pinnedColumns.includes(col.id) ? `Unpin ${col.id}` : `Pin ${col.id}`}
    </button>
  ))}
</div>
      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full divide-y divide-gray-200 border border-gray-100">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    colSpan={header.colSpan}
                    className={`px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider border-b border-gray-300
                      ${
                        header.column.getIsPinned?.() === "left"
                          ? "sticky left-0 z-20 bg-gray-100"
                          : ""
                      }`}
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        {...{
                          className: header.column.getCanSort()
                            ? "cursor-pointer select-none flex items-center justify-center"
                            : "flex justify-center",
                          onClick: header.column.getToggleSortingHandler?.(),
                        }}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {header.column.getCanSort?.() && (
                          <ArrowUpDown className="ml-2 h-4 w-4 text-green-600" />
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={`px-6 py-4 whitespace-nowrap text-sm text-gray-600 border-b border-gray-200
                      ${
                        cell.column.getIsPinned?.() === "left"
                          ? "sticky left-0 z-10 bg-white"
                          : ""
                      }`}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-700 space-x-2">
        <div className="flex items-center mb-4 sm:mb-0">
          <span className="mr-2 capitalize">Items Per Page</span>
          <select
            className="border border-gray-300 rounded px-2 py-1"
            value={table.getState().pagination.pageSize}
            onChange={(e) => table.setPageSize(Number(e.target.value))}
          >
            {[5, 10, 20, 30, 40, 50].map((pageSize) => (
              <option key={pageSize} value={pageSize}>
                {pageSize}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <button
            className="px-2 py-1 border border-gray-300 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 disabled:opacity-50"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronsLeft className="h-4 w-4" />
          </button>
          <button
            className="px-2 py-1 border border-gray-300 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 disabled:opacity-50"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <span className="flex items-center">
            <input
              min={1}
              max={table.getPageCount()}
              type="number"
              value={table.getState().pagination.pageIndex + 1}
              onChange={(e) => {
                const page = e.target.value ? Number(e.target.value) - 1 : 0;
                table.setPageIndex(page);
              }}
              className="w-16 p-2 rounded-md border border-gray-300 text-center"
            />
            <span className="ml-1">of {table.getPageCount()}</span>
          </span>

          <button
            className="px-2 py-1 border border-gray-300 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 disabled:opacity-50"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            className="px-2 py-1 border border-gray-300 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 disabled:opacity-50"
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
          >
            <ChevronsRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      
    </div>
  );
}
