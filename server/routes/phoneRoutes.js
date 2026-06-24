import { Router } from 'express';
import { getPhones, getPhoneById, createPhone, updatePhoneById, deletePhoneById } from '../controllers/phoneController.js';
import { getPreordersByPhoneId } from '../controllers/preorderController.js';
import validate from '../middlewares/validate.js';
import { createPhoneSchema, updatePhoneSchema } from '../validationSchemas/phoneSchemas.js';

const router = Router();

router.get('/', getPhones);
router.get('/:phoneId', getPhoneById);
router.get('/:phoneId/preorders', getPreordersByPhoneId);
router.post('/', validate(createPhoneSchema), createPhone);
router.patch('/:phoneId', validate(updatePhoneSchema), updatePhoneById);
router.delete('/:phoneId', deletePhoneById);

export default router;
