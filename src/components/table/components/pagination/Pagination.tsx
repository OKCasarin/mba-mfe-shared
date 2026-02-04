import { PaginationProps } from "./Pagination.types";
import PaginationStyled from "./Pagination.styles";
import { ArrowBack, ArrowForward } from "@mui/icons-material";

export function Pagination({ page, setPage }: PaginationProps) {
  function handleClick(nextPage: number): void {
    setPage(page + nextPage);
  }

  return (
    <PaginationStyled.container>
      <PaginationStyled.icon onClick={() => handleClick(-1)} disabled={page < 1}><ArrowBack /></PaginationStyled.icon>
      <PaginationStyled.icon onClick={() => handleClick(1)}><ArrowForward /></PaginationStyled.icon>
    </PaginationStyled.container>
  )
}