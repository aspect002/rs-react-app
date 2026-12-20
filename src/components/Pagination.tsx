interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
}

export const Pagination = ({ page, totalPages, onPageChange }: PaginationProps) => (
  <div>
    <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
      Previous
    </button>
    <span>
      {' '}
      Page {page} of {totalPages}{' '}
    </span>
    <button type="button" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
      Next
    </button>
  </div>
);
