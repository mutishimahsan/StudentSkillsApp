export interface Pagination<T> {
    totalCount: number;
    pageNumber: number;
    pageSize: number;
    data: T[];
}
