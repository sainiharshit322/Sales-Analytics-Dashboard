namespace sap.sd.analytics;
using { managed, Currency } from '@sap/cds/common';

entity SalesOrders : managed {
  key ID              : String(10);
      customerID      : String(10) @mandatory;
      orderDate       : Date;
      currency        : Currency;
      status          : String(20) default 'Open';
      virtual totalAmount : Decimal(15,2);
      virtual criticality : Integer;
      items           : Composition of many SalesOrderItems on items.order = $self;
}

entity SalesOrderItems {
  key ID         : UUID;
      order      : Association to SalesOrders;
      itemPos    : String(6);
      materialID : String(18) @mandatory;
      quantity   : Decimal(13,3);
      unitCode   : String(3) default 'EA';
      netPrice   : Decimal(15,2);
}