namespace demo.poc;

entity Suppliers {
  key SupplierID      : String(10);
  SupplierName        : String(80);
  OverallStatus       : String(20);
  WarningCount        : Integer;
  PaymentBlock        : String(10);
  PurchasingBlock     : String(10);
  VendorDeletion      : String(5);
  CompanyDeletion     : String(5);
  PerformanceScore    : Integer;
  ResolutionCount     : Integer;

  warnings : Composition of many Warnings
    on warnings.SupplierID = $self.SupplierID;
}

entity Warnings {
  key ID         : UUID;
  SupplierID     : String(10);
  Text           : String(255);
}
