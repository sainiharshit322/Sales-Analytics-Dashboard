using { sap.sd.analytics as db } from '../db/schema';

service AnalyticsService @(path: '/odata/v4/analytics') {
  @odata.draft.enabled
  entity SalesOrders as projection on db.SalesOrders actions {
    action approveOrder();
    action applyDiscount(percentage : Integer);
  };

  entity SalesOrderItems as projection on db.SalesOrderItems;
}

annotate AnalyticsService.SalesOrders with @(
  UI.HeaderInfo : {
    TypeName : 'Sales Order', TypeNamePlural : 'Sales Orders',
    Title : { Value : ID }, Description : { Value : customerID }
  },
  UI.SelectionFields : [ customerID, status ],
  UI.Identification : [
    { $Type : 'UI.DataFieldForAction', Action : 'AnalyticsService.approveOrder',  Label : 'Approve Order' },
    { $Type : 'UI.DataFieldForAction', Action : 'AnalyticsService.applyDiscount', Label : 'Apply Discount (%)' }
  ],
  UI.LineItem : [
    { Value : ID, Label : 'Order ID' },
    { Value : customerID, Label : 'Customer' },
    { Value : totalAmount, Label : 'Order Total' },
    { Value : status, Label : 'Status', Criticality : criticality }
  ],
  UI.Facets : [
    { $Type : 'UI.ReferenceFacet', Label : 'Order Line Items', Target : 'items/@UI.LineItem' }
  ]
);

annotate AnalyticsService.SalesOrderItems with @(
  UI.LineItem : [
    { Value : itemPos, Label : 'Position' },
    { Value : materialID, Label : 'Material' },
    { Value : quantity, Label : 'Quantity' },
    { Value : netPrice, Label : 'Net Price' }
  ]
);