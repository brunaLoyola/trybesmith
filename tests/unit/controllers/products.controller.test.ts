import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';

import app from  '../../../src/app';
import productMock from '../../mocks/products.mock';
import ProductModel from '../../../src/database/models/product.model';

chai.use(chaiHttp);

describe('POST /products', function () { 
  beforeEach(function () { sinon.restore(); });

  it('Ao receber todos os campos em body, cria o produto e o retorna corretamente', async function () {
    const httpRequestBody = productMock.inputProduct;
    const mockCreateReturn = ProductModel.build(productMock.createdProductResponse);

    sinon.stub(ProductModel, 'create').resolves(mockCreateReturn);

    const httpResponse = await chai.request(app).post('/products').send(httpRequestBody);

    expect(httpResponse.status).to.equal(201);
    expect(httpResponse.body).to.be.deep.equal(productMock.createdProductResponse);
  });
});