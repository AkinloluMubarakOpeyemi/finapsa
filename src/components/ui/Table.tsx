import React from 'react';

interface TableProps<Row extends Record<string, React.ReactNode>> {
  columns: Array<keyof Row & string>;
  data: Row[];
}

const Table = <Row extends Record<string, React.ReactNode>>({ columns, data }: TableProps<Row>) => (
  <table className="table">
    <thead>
      <tr>
        {columns.map(col => <th key={col}>{col}</th>)}
      </tr>
    </thead>
    <tbody>
      {data.map((row, index) => (
        <tr key={index}>
          {columns.map(column => <td key={column}>{row[column]}</td>)}
        </tr>
      ))}
    </tbody>
  </table>
);

export default Table;
