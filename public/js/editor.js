const sampleQuerySelect = document.getElementById("sampleQuerySelect");
const sqlEditor = document.getElementById("sqlEditor");
const runQueryBtn = document.getElementById("runQueryBtn");
const queryMessage = document.getElementById("queryMessage");
const resultTable = document.getElementById("resultTable");
const queryStats = document.getElementById("queryStats");

async function loadSampleQueries() {
  const data = await apiGet("/api/query/samples");

  if (!data.success) return;

  data.queries.forEach((query, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${query.category}: ${query.title}`;
    option.dataset.sql = query.sql;
    sampleQuerySelect.appendChild(option);
  });
}

sampleQuerySelect.addEventListener("change", () => {
  const selected = sampleQuerySelect.options[sampleQuerySelect.selectedIndex];
  if (selected.dataset.sql) {
    sqlEditor.value = selected.dataset.sql;
  }
});

runQueryBtn.addEventListener("click", async () => {
  queryMessage.textContent = "Running query...";

  const data = await apiPost("/api/query/run", {
    sql: sqlEditor.value
  });

  if (!data.success) {
    queryMessage.textContent = data.message;
    queryMessage.style.color = "#fecaca";
    return;
  }

  queryMessage.textContent = "Query executed successfully.";
  queryMessage.style.color = "#bfdbfe";

  queryStats.textContent = `${data.rowCount} rows returned in ${data.executionTime} ms`;
  renderResultTable(data.columns, data.rows);
});

function renderResultTable(columns, rows) {
  resultTable.innerHTML = "";

  if (!columns.length) {
    resultTable.innerHTML = "<tr><td>No rows returned.</td></tr>";
    return;
  }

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

  resultTable.appendChild(thead);
  resultTable.appendChild(tbody);
}

loadSampleQueries();
