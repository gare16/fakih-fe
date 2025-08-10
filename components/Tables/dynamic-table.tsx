import React, { useState, useMemo } from "react";
import { Column } from "@/types/column";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";

type DynamicTableProps<T> = {
  columns: Column<T>[];
  data: T[] | undefined;
  loading?: boolean;
  emptyMessage?: string;
  enablePagination?: boolean;
  itemsPerPage?: number;
  showPaginationInfo?: boolean;
};

export function DynamicTable<T extends object>({
  columns,
  data,
  loading = false,
  emptyMessage = "No data available",
  enablePagination = true,
  itemsPerPage = 10,
  showPaginationInfo = true,
}: DynamicTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter data based on search term
  const filteredData = useMemo(() => {
    if (!data || !searchTerm.trim()) return data;

    return data.filter((row) => {
      return columns.some((column) => {
        const value = row[column.accessor];
        if (value === null || value === undefined) return false;

        // Convert value to string and search case-insensitively
        const stringValue = String(value).toLowerCase();
        return stringValue.includes(searchTerm.toLowerCase());
      });
    });
  }, [data, searchTerm, columns]);

  // Calculate pagination values based on filtered data
  const totalItems = filteredData?.length || 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Get current page data from filtered results
  const currentData = useMemo(() => {
    if (!enablePagination || !filteredData) return filteredData;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, startIndex, endIndex, enablePagination]);

  // Reset to first page when search term changes
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Helper function to safely render cell content
  const renderCellContent = (row: T, col: Column<T>): React.ReactNode => {
    try {
      if (col.render) {
        return col.render(row);
      }

      const value = row[col.accessor];
      if (value === null || value === undefined) {
        return "-";
      }

      // Handle different data types appropriately
      if (typeof value === "boolean") {
        return value ? "Yes" : "No";
      }

      if (typeof value === "number") {
        return value.toLocaleString();
      }

      return String(value);
    } catch (error) {
      console.error("Error rendering cell content:", error);
      return "-";
    }
  };

  // Generate a more meaningful key for rows
  const getRowKey = (row: T, index: number): string => {
    // Try to use 'id' field if available, otherwise fall back to index
    const idField = "id" as keyof T;
    const userIdField = "userId" as keyof T;

    if (idField in row && row[idField]) {
      return String(row[idField]);
    }

    if (userIdField in row && row[userIdField]) {
      return String(row[userIdField]);
    }

    return `row-${index}`;
  };

  if (loading) {
    return (
      <div className="min-w-full">
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded mb-4"></div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-8 bg-gray-100 rounded mb-2"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Search Input */}
      <div className="mb-4">
        <div className="relative max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search across all columns..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
        </div>
        {searchTerm && (
          <div className="mt-2 text-sm text-gray-600">
            Found {totalItems} result{totalItems !== 1 ? "s" : ""} for "
            {searchTerm}"
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table
          className="min-w-full text-sm text-left text-gray-600"
          role="table"
          aria-label="Data table"
        >
          <thead className="text-xs text-blue-700 uppercase bg-gray-50">
            <tr role="row">
              {columns.map((col, idx) => (
                <th
                  key={`header-${idx}`}
                  scope="col"
                  className={`py-3 px-4 font-medium ${col.className || ""}`}
                  role="columnheader"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {!currentData || currentData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-8 px-4 text-center text-gray-500"
                  role="cell"
                >
                  {searchTerm
                    ? `No results found for "${searchTerm}"`
                    : emptyMessage}
                </td>
              </tr>
            ) : (
              currentData.map((row, rowIndex) => (
                <tr
                  key={getRowKey(row, startIndex + rowIndex)}
                  className="border-b hover:bg-gray-50 transition-colors duration-150"
                  role="row"
                >
                  {columns.map((col, colIndex) => (
                    <td
                      key={`${getRowKey(row, startIndex + rowIndex)}-${
                        col.accessor as string
                      }`}
                      className={`py-3 px-4 whitespace-nowrap ${
                        col.className || ""
                      }`}
                      role="cell"
                    >
                      {renderCellContent(row, col)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {enablePagination && filteredData && filteredData.length > 0 && (
        <div className="mt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Pagination Info */}
          {showPaginationInfo && (
            <div className="text-sm text-gray-600">
              Showing {Math.min(startIndex + 1, totalItems)} to{" "}
              {Math.min(endIndex, totalItems)} of {totalItems} entries
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center gap-2">
              {/* Previous Button */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </button>

              {/* Page Numbers */}
              <div className="flex items-center gap-1">
                {getPageNumbers().map((page, index) => (
                  <React.Fragment key={index}>
                    {page === "..." ? (
                      <span className="px-3 py-2 text-sm text-gray-500">
                        ...
                      </span>
                    ) : (
                      <button
                        onClick={() => handlePageChange(page as number)}
                        className={`px-3 py-2 text-sm font-medium rounded-lg ${
                          currentPage === page
                            ? "text-blue-600 bg-blue-500 border border-blue-300"
                            : "text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700"
                        }`}
                      >
                        {page}
                      </button>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
