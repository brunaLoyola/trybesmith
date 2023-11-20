import { Router } from 'express';
import productController from '../controller/product.controller';

const router = Router();

router.post('/products', productController.create);
router.get('/products', productController.listAll);

export default router;