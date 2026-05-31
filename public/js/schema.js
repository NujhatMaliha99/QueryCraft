const tableList = document.getElementById("tableList");
const tableTitle = document.getElementById("tableTitle");
const columnDetails = document.getElementById("columnDetails");
const sampleRowsTable = document.getElementById("sampleRowsTable");

async function loadTables() {
  const data = await apiGet("/api/schema/tables");

  if (!data.success) return;

  tableList.innerHTML = "";

  data.tables.forEach((table) => {
    const div = document.createElement("div");
    div.className = "table-item";
    div.textContent = table;
    div.addEventListener("click", () => loadTableDetails(table));
    tableList.appendChild(div);
  });
}

async function loadTableDetails(table) {
  const data = await apiGet(`/api/schema/tables/${table}`);

  if (!data.success) return;

  tableTitle.textContent = table;
  columnDetails.innerHTML = "";

  data.columns.forEach((column) => {
    const span = document.createElement("span");
    span.className = "column-pill";
    span.textContent = `${column.name}: ${column.type}`;
    columnDetails.appendChild(span);
  });

  renderSampleRows(data.sampleRows);
}

function renderSampleRows(rows) {
  sampleRowsTable.innerHTML = "";

  if (!rows.length) {
    sampleRowsTable.innerHTML = "<tr><td>No sample rows.</td></tr>";
    return;
  }

  const columns = Object.keys(rows[0]);
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");

  columns.forEach((column) => {
    const th = document.createElement("th");
    th.textContent = column;
    headRow.appendChild(th);
  });

  thead.appendChild(headRow);

  const tbody = document.createElement("tbody");

  rows.forEach((row) => {
    const tr = document.createElement("tr");

    columns.forEach((column) => {
      const td = document.createElement("td");
      td.textContent = row[column];
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });

  sampleRowsTable.appendChild(thead);
  sampleRowsTable.appendChild(tbody);
}

loadTables();
