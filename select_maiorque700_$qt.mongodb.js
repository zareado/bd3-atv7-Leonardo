const database = "BD3-NoSQL-Produtos";

const collection = "bd3-nosql-atv2";

use(database);
//db.createCollection(collection);

db[collection].updateOne(
    { "codigo_produto": 3 },
    { $set: { "valor": 900 } });

db[collection].find(
    { "valor": { $gt: 700 } }
);

