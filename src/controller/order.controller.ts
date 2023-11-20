import { Request, Response } from 'express';

import orderService from '../service/order.service';

async function findAllOrder(req: Request, res: Response): Promise<void> {
  try {
    const orders = await orderService.findAllOrder();

    res.status(200).json(orders.data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao listar os pedidos' });
  }
}

export default {
  findAllOrder,
};