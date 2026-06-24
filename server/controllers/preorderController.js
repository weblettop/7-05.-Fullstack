import db from '../models/index.js';
const { Preorder, Phone } = db;

async function getPreordersByPhoneId(req, res) {
  const phone = await Phone.findByPk(req.params.phoneId);
  if (!phone) return res.status(404).json({ message: 'Phone not found' });
  const preorders = await Preorder.findAll({
    where: { phoneId: req.params.phoneId },
    order: [['id', 'ASC']],
  });
  res.json(preorders);
}

async function getExtendedPreorders(req, res) {
  const preorders = await Preorder.findAll({
    include: [{ model: Phone, as: 'phone', attributes: ['id', 'brand', 'model', 'color'] }],
    order: [['id', 'ASC']],
  });
  res.json(preorders);
}

async function createPreorder(req, res) {
  const { phoneId, orderDate, status, quantity, customerPhone } = req.body;
  const phone = await Phone.findByPk(phoneId);
  if (!phone) return res.status(404).json({ message: 'Phone not found' });
  const preorder = await Preorder.create({
    phoneId,
    orderDate,
    status: status || 'pending',
    quantity,
    customerPhone,
  });
  res.status(201).json(preorder);
}

async function updatePreorder(req, res) {
  const preorder = await Preorder.findByPk(req.params.id);
  if (!preorder) return res.status(404).json({ message: 'Preorder not found' });
  await preorder.update(req.body);
  res.json(preorder);
}

async function deletePreorder(req, res) {
  const preorder = await Preorder.findByPk(req.params.id);
  if (!preorder) return res.status(404).json({ message: 'Preorder not found' });
  await preorder.destroy();
  res.json({ id: Number(req.params.id) });
}

export {
  getPreordersByPhoneId,
  getExtendedPreorders,
  createPreorder,
  updatePreorder,
  deletePreorder,
};
