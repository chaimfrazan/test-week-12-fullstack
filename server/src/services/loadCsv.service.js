import csv from "async-csv";
import fs from "fs/promises";

export async function loadCsv() {
  const csvString = await fs.readFile("src/db/terrorData.csv", "utf-8");

  const rows = await csv.parse(csvString, { columns: true });
  const list = rows.slice(0, 50);
  return list;
}

export async function serviceSearch(search, iyear1, iyear2) {
  const data = await loadCsv();
  for (let index = 0; index < data.length; index++) {
    if (
      data[index].country_txt === search &&
      data[index].iyear > iyear1 &&
      data[index].iyear < iyear2
    ) {
      return data[index];
    }
  }
}
