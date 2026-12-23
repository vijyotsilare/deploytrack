const Service = require('../models/Service');
const Deployment = require('../models/Deployment');
const Incident = require('../models/Incident');

const notFound = (res) => res.status(404).json({ message: 'Not found' });

exports.getServices = async (req, res) => {
  const services = await Service.find().lean();
  const active = await Incident.find({ status: { $ne: 'resolved' } }).lean();
  res.json(services.map((s) => {
    const own = active.filter((i) => String(i.service) === String(s._id));
    let health = own.length ? 'Degraded' : 'Healthy';
    if (own.some((i) => i.severity === 'critical')) health = 'Down';
    return { ...s, health };
  }));
};

exports.createService = async (req, res) => {
  const { name, description } = req.body || {};
  res.status(201).json(await Service.create({ name, description }));
};

exports.updateService = async (req, res) => {
  const { name, description } = req.body || {};
  const service = await Service.findByIdAndUpdate(req.params.id, { name, description },
    { returnDocument: 'after', runValidators: true });
  if (!service) return notFound(res);
  res.json(service);
};

exports.deleteService = async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) return notFound(res);
  await Deployment.deleteMany({ service: service._id });
  await Incident.deleteMany({ service: service._id });
  res.json({ message: 'Deleted' });
};

exports.getDeployments = async (req, res) => {
  res.json(await Deployment.find().populate('service', 'name').sort('-deployedAt'));
};

exports.createDeployment = async (req, res) => {
  const { service, version, environment, status } = req.body || {};
  if (!(await Service.exists({ _id: service }))) return notFound(res);
  res.status(201).json(await Deployment.create(
    { service, version, environment, status, deployedBy: req.user.name }));
};

exports.getIncidents = async (req, res) => {
  const incidents = await Incident.find().populate('service', 'name').sort('-startedAt').lean();
  res.json(await Promise.all(incidents.map(async (i) => ({
    ...i,
    possibleCause: await Deployment.findOne({
      service: i.service._id,
      environment: 'production',
      status: 'success',
      deployedAt: { $lte: i.startedAt },
    }).sort('-deployedAt'),
  }))));
};

exports.createIncident = async (req, res) => {
  const { service, title, severity } = req.body || {};
  if (!(await Service.exists({ _id: service }))) return notFound(res);
  res.status(201).json(await Incident.create({ service, title, severity }));
};

exports.updateIncident = async (req, res) => {
  const { status } = req.body || {};
  if (!['open', 'investigating', 'resolved'].includes(status)) {
  return res.status(400).json({ message: 'Invalid status' });
  }
  const incident = await Incident.findById(req.params.id);
  if (!incident) return notFound(res);
  incident.status = status;
  incident.resolvedAt = status === 'resolved' ? new Date() : undefined;
  res.json(await incident.save());
};