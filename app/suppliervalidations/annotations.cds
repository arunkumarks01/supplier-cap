using SupplierService as service from '../../srv/service';
annotate service.Suppliers with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'SupplierID',
                Value : SupplierID,
            },
            {
                $Type : 'UI.DataField',
                Label : 'SupplierName',
                Value : SupplierName,
            },
            {
                $Type : 'UI.DataField',
                Label : 'OverallStatus',
                Value : OverallStatus,
            },
            {
                $Type : 'UI.DataField',
                Label : 'WarningCount',
                Value : WarningCount,
            },
            {
                $Type : 'UI.DataField',
                Label : 'PaymentBlock',
                Value : PaymentBlock,
            },
            {
                $Type : 'UI.DataField',
                Label : 'PurchasingBlock',
                Value : PurchasingBlock,
            },
            {
                $Type : 'UI.DataField',
                Label : 'VendorDeletion',
                Value : VendorDeletion,
            },
            {
                $Type : 'UI.DataField',
                Label : 'CompanyDeletion',
                Value : CompanyDeletion,
            },
            {
                $Type : 'UI.DataField',
                Label : 'PerformanceScore',
                Value : PerformanceScore,
            },
            {
                $Type : 'UI.DataField',
                Label : 'ResolutionCount',
                Value : ResolutionCount,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
    ],
);

