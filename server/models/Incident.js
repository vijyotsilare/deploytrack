const { Schema, model } = require('mongoose');

module.exports = model('Incident', new Schema({
  service: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
  title: { type: String, required: true, trim: true },
  severity: { type: String, enum: ['low', 'medium', 'critical'], default: 'medium' },
  status: { type: String, enum: ['open', 'investigating', 'resolved'], default: 'open' },
  startedAt: { type: Date, default: Date.now },
  resolvedAt: Date,
}));