import OrderModel from '../database/models/order.model';
import ProductModel from '../database/models/product.model';
import { ReturnOrders } from '../types/Return';
import { ServiceResponse } from '../types/ServiceResponse';

async function findAllOrder(): Promise<ServiceResponse<ReturnOrders[]>> {
  const orders = await OrderModel.findAll({
    include: [
      {
        model: ProductModel,
        as: 'productIds',
        attributes: ['id'],
      },
    ],
  });
  
  const correctOrders = orders.map(({ dataValues }) => ({
    id: dataValues.id,
    userId: dataValues.userId,
    productIds: dataValues.productIds?.map((product) => product.id),
  }));
  
  return { status: 'SUCCESSFUL', data: correctOrders };
}

export default {
  findAllOrder,
};