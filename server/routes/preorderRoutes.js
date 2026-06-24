import { Router } from 'express';
import { getExtendedPreorders, createPreorder, updatePreorder, deletePreorder } from '../controllers/preorderController.js';

const router = Router();

router.get('/', getExtendedPreorders);
router.post('/', createPreorder);
router.patch('/:id', updatePreorder);
router.delete('/:id', deletePreorder);

export default router;
