/**
 * Item Model Data Schema Placeholder
 */

class ItemModel {
  constructor(id, name, expiryDate, category, quantity) {
    this.id = id;
    this.name = name;
    this.expiryDate = expiryDate;
    this.category = category;
    this.quantity = quantity;
  }
}

module.exports = ItemModel;
