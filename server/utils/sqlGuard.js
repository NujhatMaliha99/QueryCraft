function normalizeSql(sql) {
  return sql.trim().replace(/\s+/g, " ");
}

function isSelectOnly(sql) {
  const normalized = normalizeSql(sql).toLowerCase();

  const forbidden = [
    "insert ",
    "update ",
    "delete ",
    "drop ",
    "alter ",
    "create ",
    "replace ",
    "truncate ",
    "attach ",
    "detach ",
    "pragma "
  ];

  if (!normalized.startsWith("select") && !normalized.startsWith("with")) {
    return false;
  }

  return !forbidden.some((word) => normalized.includes(word));
}

module.exports = {
  normalizeSql,
  isSelectOnly
};
