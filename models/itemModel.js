const db = require('../config/database.js');

const Item = {
  getAll: () => {
    return db.query('SELECT * FROM items');
  },

  getById: (id) => {
    return db.query('SELECT * FROM items WHERE id = ?', [id]);
  },

  create: (data) => {
    return db.query(
      'INSERT INTO items (name, price) VALUES (?, ?)',
      [data.name, data.price]
    );
  },

  update: (id, data) => {
    return db.query(
      'UPDATE items SET name = ?, price = ? WHERE id = ?',
      [data.name, data.price, id]
    );
  },

  delete: (id) => {
    return db.query('DELETE FROM items WHERE id = ?', [id]);
  }
};

module.exports = Item;
