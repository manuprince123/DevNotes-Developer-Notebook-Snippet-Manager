import { useState } from 'react';

interface UsePaginationOptions {
  initialPage?: number;
  initialSize?: number;
  totalPages?: number;
}

interface UsePaginationReturn {
  page: number;
  size: number;
  setPage: (page: number) => void;
  setSize: (size: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  goToPage: (page: number) => void;
  canGoPrev: boolean;
  canGoNext: boolean;
  totalPages: number;
}

export function usePagination({
  initialPage = 0,
  initialSize = 10,
  totalPages: totalPagesFromProps = 1,
}: UsePaginationOptions = {}): UsePaginationReturn {
  const [page, setPage] = useState(initialPage);
  const [size, setSize] = useState(initialSize);
  const [totalPages, _setTotalPages] = useState(totalPagesFromProps);

  const nextPage = () => setPage((p) => Math.min(p + 1, totalPages - 1));
  const prevPage = () => setPage((p) => Math.max(p - 1, 0));
  const goToPage = (p: number) => setPage(Math.max(0, Math.min(p, totalPages - 1)));

  return {
    page,
    size,
    setPage: goToPage,
    setSize,
    nextPage,
    prevPage,
    goToPage,
    canGoPrev: page > 0,
    canGoNext: page < totalPages - 1,
    totalPages,
  };
}
