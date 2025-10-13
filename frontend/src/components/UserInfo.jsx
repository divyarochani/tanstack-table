import React from "react";
import mockData from "../constants/data.json";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  getPaginationRowModel,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Mail,
  Phone,
  Search,
  User,
} from "lucide-react";

const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor("id", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <User className="mr-2" size={16} />
        ID
      </span>
    ),
  }),
  columnHelper.accessor("name", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <User className="mr-2" size={16} />
        Name
      </span>
    ),
  }),
  columnHelper.accessor("email", {
    id: "email",
    cell: (info) => (
      <span className="italic text-blue-600">{info.getValue()}</span>
    ),
    header: () => (
      <span className="flex items-center">
        <Mail className="mr-2" size={16} />
        EMAIL
      </span>
    ),
  }),
  columnHelper.accessor("phone", {
    cell: (info) => info.getValue(),
    header: () => (
      <span className="flex items-center">
        <Phone className="mr-2" size={16} />
        Phone
      </span>
    ),
  }),
];

export default function UserInfo() {
  const [data, setData] = React.useState(() => [...mockData]);
  const [sorting, setSorting] = React.useState([]);
  const [search, setSearch] = React.useState("");

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter: search,
    },
    //pagination-------------------
    initialState: {
      pagination: {
        pageSize: 5,
      },
    },

    getCoreRowModel: getCoreRowModel(),
    //sorting---------------------
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    //searching-------------------------
    onGlobalFilterChange: setSearch,
    getFilteredRowModel: getFilteredRowModel(),
    //pagination-------------------
    getPaginationRowModel: getPaginationRowModel(),
  });
  // console.log(table.getFilteredRowModel())
  return (
    <div className="flex flex-col min-h-screen max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold mb-6 text-center ">
        User Information
      </h1>
      {/* //search box ----------------------------------------- */}
      <div className="mb-4 relative">
        <input
          value={search ?? ""}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Here"
          className="w-full pl-10 pr-4 py-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
        />
        <Search
          className="absolute left-3 top-1/2 transition-transform duration-200 -translate-y-4 text-gray-400 hover:text-green-700  hover:scale-110"
          size={18}
        />
      </div>

      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    <div
                      {...{
                        className: header.column.getCanSort()
                          ? "cursor-pointer select-none flex items-center"
                          : " ",
                        onClick: header.column.getToggleSortingHandler(),
                      }}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      <ArrowUpDown className="ml-2 h-4 w-4 text-green-600" />
                    </div>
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
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* pagination----------------------------------------- */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-700 space-x-2">
        <div className="flex items-center mb-4 sm:mb-0">
          <span className="mr-2 capitalize">items per page</span>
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
            <ChevronsLeft className="h-4 w-4" size={20} />
          </button>
          <button
            className="px-2 py-1 border border-gray-300 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 disabled:opacity-50"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className="h-4 w-4" size={20} />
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
            <span className="ml-1"> of {table.getPageCount()}</span>
          </span>

          <button
            className="px-2 py-1 border border-gray-300 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 disabled:opacity-50"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRight className="h-4 w-4" size={20} />
          </button>
          <button
            className="px-2 py-1 border border-gray-300 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 disabled:opacity-50"
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
          >
            <ChevronsRight className="h-4 w-4" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
