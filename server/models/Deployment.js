const { Schema, model } = require('mongoose');

module.exports = model('Deployment', new Schema({
  service: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
  version: { type: String, required: true, trim: true },
  environment: { type: String, enum: ['staging', 'production'], default: 'production' },
  status: { type: String, enum: ['success', 'failed', 'rolled_back'], default: 'success' },
  deployedBy: String,
  deployedAt: { type: Date, default: Date.now },
}));