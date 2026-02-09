sap.ui.define([
  "sap/ui/core/mvc/ControllerExtension",
  "sap/ui/mdc/table/Column",
  "sap/m/HBox",
  "sap/m/Text",
  "sap/m/Button",
  "sap/m/Popover",
  "sap/m/List",
  "sap/m/StandardListItem",
  "sap/m/CustomListItem"
], function (
  ControllerExtension,
  Column,
  HBox,
  Text,
  Button,
  Popover,
  List,
  StandardListItem,
  CustomListItem
) {
  "use strict";

  return ControllerExtension.extend("suppliervalidations.ext.controller.ListReportExt", {
    override: {
      onInit: function () {
        console.log("ListReportExt onInit called");
      },

      onAfterRendering: function () {
        if (this._warningColumnAdded) {
          return;
        }

        var aTables = this.base.getView().findAggregatedObjects(true, function (o) {
          return o.isA("sap.ui.mdc.Table");
        });
        var oTable = aTables && aTables[0];
        if (!oTable) {
          console.log("No MDC table found");
          return;
        }

        var bExists = oTable.getColumns().some(function (c) {
          return c.getProperty("header") === "Warning";
        });
        if (bExists) {
          console.log("Warning column already exists");
          this._warningColumnAdded = true;
          return;
        }

        console.log("Adding Warning column now");

        var oColumn = new Column({
          header: "Warning",
          dataProperty: "WarningCount",
          width: "8rem",
          sortProperty: "WarningCount",
          filterProperty: "WarningCount",
          p13nData: {
            columnKey: "Warning",
            leadingProperty: "WarningCount",
            sortProperty: "WarningCount",
            filterProperty: "WarningCount",
            columnIndex: 2
          }
        });

        oColumn.setTemplate(new HBox({
          alignItems: "Center",
          justifyContent: "Start",
          items: [
            new Text({ text: "{WarningCount}" }),
            new Button({
              type: "Transparent",
              icon: "sap-icon://message-warning",
              tooltip: "Warnings",
              press: this.onWarningPress.bind(this)
            })
          ]
        }));

        // oTable.addColumn(oColumn, 2);
        oTable.insertColumn(oColumn, 2);
        this._warningColumnAdded = true;
        oTable.invalidate();
      }
    },

    onWarningPress: function (oEvent) {
      var oButton = oEvent.getSource();
      var oCtx = oButton.getBindingContext();

      if (!this._oWarningPopover) {
        this._oWarningPopover = new Popover({
        placement: "Right",
        showHeader: false,
        contentWidth: "30rem",   // wider so long text fits
        verticalScrolling: true,
        content: [
          new List({
            showSeparators: "None",
            items: {
              path: "warnings",
              template: new CustomListItem({
                content: new Text({
                  text: "{Text}",
                  wrapping: true,
                  width: "100%"
                })
              })
            }
          })
        ]
      });


        this.base.getView().addDependent(this._oWarningPopover);
      }

      this._oWarningPopover.setBindingContext(oCtx);
      this._oWarningPopover.openBy(oButton);
    }
  });
});
