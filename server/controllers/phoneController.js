import db from '../models/index.js';
const { Phone } = db;

async function getPhones(req, res) {
  const phones = await Phone.findAll({ order: [['id', 'ASC']] });
  res.json(phones);
}

async function getPhoneById(req, res) {
  const phone = await Phone.findByPk(req.params.phoneId);
  if (!phone) return res.status(404).json({ message: 'Phone not found' });
  res.json(phone);
}

async function createPhone(req, res) {
  const phone = await Phone.create(req.body);
  res.status(201).json(phone);
}

async function updatePhoneById(req, res) {
  const phone = await Phone.findByPk(req.params.phoneId);
  if (!phone) return res.status(404).json({ message: 'Phone not found' });
  await phone.update(req.body);
  res.json(phone);
}

async function deletePhoneById(req, res) {
  const phone = await Phone.findByPk(req.params.phoneId);
  if (!phone) return res.status(404).json({ message: 'Phone not found' });
  await phone.destroy();
  res.json({ message: 'Phone deleted successfully', deletedPhone: phone });
}

export {
  getPhones,
  getPhoneById,
  createPhone,
  updatePhoneById,
  deletePhoneById,
};
