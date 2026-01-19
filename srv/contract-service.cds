using { contractManagement } from '../db/schema.cds';

service ContractService {
  @odata.draft.enabled
  entity Suppliers as projection on contractManagement.Suppliers;
  @odata.draft.enabled
  entity PurchaseContracts as projection on contractManagement.PurchaseContracts;
  @odata.draft.enabled
  entity ContractBudgets as projection on contractManagement.ContractBudgets;
}