const database = "BD3-NoSQL-Produtos";
const collection = "bd3-nosql-atv2";

use(database);

db[collection].find(
  {
    valor: {
      $gte: 500,  // maior ou igual a 500
      $lte: 950   // menor ou igual a 950
    }
  }
);
