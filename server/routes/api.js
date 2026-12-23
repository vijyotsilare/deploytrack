const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/trackerController');

router.use(auth);
router.route('/services').get(c.getServices).post(c.createService);
router.route('/services/:id').put(c.updateService).delete(c.deleteService);
router.route('/deployments').get(c.getDeployments).post(c.createDeployment);
router.route('/incidents').get(c.getIncidents).post(c.createIncident);
router.put('/incidents/:id', c.updateIncident);

module.exports = router;