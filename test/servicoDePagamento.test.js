import {ServicoDePagamento} from '../src/servicoDePagamento.js';
import assert from 'node:assert';


describe('Validar serviço de pagamentos', function(){
    it('Validar pagamento superior a 100.00', function(){
          const servicoDePagamento = new ServicoDePagamento();
          servicoDePagamento.pagar('0987-7656-3475', 'Samar', 156.87);
          console.log(servicoDePagamento.consultarUltimoPagamento());
          const ultimoPagamento = servicoDePagamento.consultarUltimoPagamento();
          assert.equal(ultimoPagamento.codigoBarra, '0987-7656-3475');
          assert.equal(ultimoPagamento.empresa, 'Samar');
          assert.equal(ultimoPagamento.valor, 156.87);
          assert.equal(ultimoPagamento.categoria, 'cara');

    })
    it('Validar pagamento inferior a 100.00', function(){
          const servicoDePagamento = new ServicoDePagamento();
          servicoDePagamento.pagar('0987-7656-3475', 'Samar', 99.87);
          console.log(servicoDePagamento.consultarUltimoPagamento());
          const ultimoPagamento = servicoDePagamento.consultarUltimoPagamento();
          assert.equal(ultimoPagamento.codigoBarra, '0987-7656-3475');
          assert.equal(ultimoPagamento.empresa, 'Samar');
          assert.equal(ultimoPagamento.valor, 99.87);
          assert.equal(ultimoPagamento.categoria, 'padrão');
    })
    it('Validar pagamento igual a 100.00', function(){
          const servicoDePagamento = new ServicoDePagamento();
          servicoDePagamento.pagar('0987-7656-3475', 'Samar', 100.00);
          console.log(servicoDePagamento.consultarUltimoPagamento());
          const ultimoPagamento = servicoDePagamento.consultarUltimoPagamento();
          assert.equal(ultimoPagamento.codigoBarra, '0987-7656-3475');
          assert.equal(ultimoPagamento.empresa, 'Samar');
          assert.equal(ultimoPagamento.valor, 100.00);
          assert.equal(ultimoPagamento.categoria, 'cara');
    })
})