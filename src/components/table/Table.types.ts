export interface TableProps {
  headers: Array<string>;
  data: Array<Array<string>>;
  page: number;
  isLoading: boolean;
  height?: string;
  setPage: (page: number) => void;
}