using { SupplierService } from './service';

annotate SupplierService.Suppliers with @UI: {
  HeaderInfo: {
    TypeName: 'Supplier',
    TypeNamePlural: 'Suppliers',
    Title: { Value: SupplierName }
  },
  SelectionFields: [ SupplierID, SupplierName ],
  LineItem: [
    { Value: SupplierID,      Label: 'Supplier ID' },
    { Value: SupplierName,    Label: 'Supplier Name' },
    { Value: OverallStatus,   Label: 'Overall Block Status' },
    { Value: PaymentBlock,    Label: 'Payment Block' },
    { Value: PurchasingBlock, Label: 'Purchasing Block' },
    { Value: VendorDeletion,  Label: 'Vendor Deletion' },
    { Value: CompanyDeletion, Label: 'Company Deletion' },
    { Value: PerformanceScore,Label: 'Performance Score' },
    { Value: ResolutionCount, Label: 'Resolution Count' }
  ]
};
