sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"salesordersui/test/integration/pages/SalesOrdersList.gen",
	"salesordersui/test/integration/pages/SalesOrdersObjectPage.gen",
	"salesordersui/test/integration/pages/SalesOrderItemsObjectPage.gen"
], function (JourneyRunner, SalesOrdersListGenerated, SalesOrdersObjectPageGenerated, SalesOrderItemsObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('salesordersui') + '/test/flp.html#app-preview',
        pages: {
			onTheSalesOrdersListGenerated: SalesOrdersListGenerated,
			onTheSalesOrdersObjectPageGenerated: SalesOrdersObjectPageGenerated,
			onTheSalesOrderItemsObjectPageGenerated: SalesOrderItemsObjectPageGenerated
        },
        async: true
    });

    return runner;
});

