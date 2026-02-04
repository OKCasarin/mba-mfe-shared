import { TableCell as MuiTableCell } from "@mui/material";
import { TableCellProps } from "./TableCell.types";
import TableCellStyled from "./TableCell.styles";

function TableCellComponent({ children }: TableCellProps) {
  return (
    <TableCellStyled.container>{children}</TableCellStyled.container>
  );
}

export function TableCell({ children }: TableCellProps) {
  return (
    <MuiTableCell component={TableCellComponent}>{children}</MuiTableCell>
  );
}