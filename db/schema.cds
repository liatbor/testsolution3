namespace contractManagement;
using { cuid, Currency } from '@sap/cds/common';

entity Suppliers : cuid {
  name: String(100);
  contactEmail: String(100);
  contactPhone: String(20);
  address: String(200);
}

@assert.unique: { contractNumber: [contractNumber] }
entity PurchaseContracts : cuid {
  contractNumber: String(20) @mandatory;
  title: String(100);
  startDate: Date;
  endDate: Date;
  status: String(20);
  description: String(500);
  supplier: Association to Suppliers;
}

entity ContractBudgets : cuid {
  budgetName: String(100);
  targetAmount: Decimal(15,2);
  Currency: Currency;
  spentAmount: Decimal(15,2);
  remainingAmount: Decimal(15,2) = (targetAmount - spentAmount) stored;
  contract: Association to PurchaseContracts;
}

