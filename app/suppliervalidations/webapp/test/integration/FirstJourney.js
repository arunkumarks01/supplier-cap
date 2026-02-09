sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheSuppliersList.iSeeThisPage();
            Then.onTheSuppliersList.onFilterBar().iCheckFilterField("SupplierID");
            Then.onTheSuppliersList.onFilterBar().iCheckFilterField("SupplierName");
            Then.onTheSuppliersList.onTable().iCheckColumns(9, {"SupplierID":{"header":"Supplier ID"},"SupplierName":{"header":"Supplier Name"},"OverallStatus":{"header":"Overall Block Status"},"PaymentBlock":{"header":"Payment Block"},"PurchasingBlock":{"header":"Purchasing Block"},"VendorDeletion":{"header":"Vendor Deletion"},"CompanyDeletion":{"header":"Company Deletion"},"PerformanceScore":{"header":"Performance Score"},"ResolutionCount":{"header":"Resolution Count"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheSuppliersList.onFilterBar().iExecuteSearch();
            
            Then.onTheSuppliersList.onTable().iCheckRows();

            When.onTheSuppliersList.onTable().iPressRow(0);
            Then.onTheSuppliersObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});