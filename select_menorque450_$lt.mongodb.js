const database = "BD3-NoSQL-Produtos";

const collection = "bd3-nosql-atv2";

use(database);
//db.createCollection(collection);


db[collection].find(
    { "valor": { $lt: 450 } }
);

