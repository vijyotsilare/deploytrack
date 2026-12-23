const { Schema, model } = require('mongoose');

module.exports = model('Service', new Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
}, { timestamps: true }));