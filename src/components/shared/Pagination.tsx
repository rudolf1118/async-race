import Button from './Button';
import styles from './Pagination.module.css';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

function Pagination({ currentPage, totalItems, itemsPerPage, onPageChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  return (
    <div className={styles.pagination}>
      <Button size="sm" disabled={currentPage <= 1} onClick={() => onPageChange(currentPage - 1)}>
        Prev
      </Button>
      <span className={styles.info}>
        Page {currentPage} / {totalPages}
      </span>
      <Button
        size="sm"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </Button>
    </div>
  );
}

export default Pagination;
