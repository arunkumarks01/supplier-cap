using { demo.poc as db } from '../db/schema';

service SupplierService {
  entity Suppliers as projection on db.Suppliers;
  entity Warnings  as projection on db.Warnings;
}
