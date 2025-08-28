const database = 'BD3-NoSQL-Produtos';

const collection = 'bd3-nosql-atv2';

use (database);
db.createCollection(collection);

db[collection].insertMany(
    [
        {
            "codigo_produto": 1,
            "nome_produto": "Fone de Ouvido Bluetooth",
            "desc_produto": "Fone sem fio com cancelamento de ruído",
            "valor": 350
        },
        {
            "codigo_produto": 2,
            "nome_produto": "Cafeteira Elétrica",
            "desc_produto": "Cafeteira 30 xícaras, inox",
            "valor": 220
        },
        {
            "codigo_produto": 3,
            "nome_produto": "Relógio Smartwatch",
            "desc_produto": "Relógio inteligente com monitor cardíaco",
            "valor": 700
        },
        {
            "codigo_produto": 4,
            "nome_produto": "Liquidificador",
            "desc_produto": "Liquidificador 900W, 5 velocidades",
            "valor": 180
        },
        {
            "codigo_produto": 5,
            "nome_produto": "Aspirador de Pó",
            "desc_produto": "Aspirador portátil, filtro HEPA",
            "valor": 480
        },
        {
            "codigo_produto": 6,
            "nome_produto": "Mochila",
            "desc_produto": "Mochila Militar 50L ",
            "valor": 160
        },
        {
            "codigo_produto": "7",
            "nome_produto": "Relogio Casio",
            "desc_produto": "Relogio Casio Digital, Prata",
            "valor": "200"
        },
        {
            "codigo_produto": "8",
            "nome_produto": "Relogio Casio",
            "desc_produto": "Relogio Casio Digital, Prata",
            "valor": "200"
        },
        {
            "codigo_produto": "9",
            "nome_produto": "Forno Eletrico Philco",
            "desc_produto": "Forno Eletrico com grade ajustavel",
            "valor": "450"
        },
        {
            "codigo_produto": "10",
            "nome_produto": "Cubo Magico Profissional",
            "desc_produto": "Cubo Magico Magnetico 3x3x3",
            "valor": "160"
        }       
    ]
)