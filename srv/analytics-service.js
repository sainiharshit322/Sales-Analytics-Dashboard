const cds = require('@sap/cds');

module.exports = class AnalyticsService extends cds.ApplicationService {
  init() {
    const { SalesOrders, SalesOrderItems } = this.entities;

    // Calculate totalAmount and status color after reading orders
    this.after('READ', SalesOrders, async (orders) => {
      if (!orders) return;
      const list = Array.isArray(orders) ? orders : [orders];
      for (const order of list) {
        order.criticality = order.status === 'Approved' ? 3 : 2;
        const items = await SELECT.from(SalesOrderItems).where({ order_ID: order.ID });
        order.totalAmount = items.reduce(
          (sum, i) => sum + Number(i.quantity || 0) * Number(i.netPrice || 0), 0
        );
      }
    });

    // Approve Order button logic
    this.on('approveOrder', SalesOrders, async (req) => {
      const id = req.params[0]?.ID ?? req.params[0];
      await UPDATE(SalesOrders).set({ status: 'Approved' }).where({ ID: id });
      req.info(`Order ${id} approved.`);
    });

    // Apply Discount button logic
    this.on('applyDiscount', SalesOrders, async (req) => {
      const id = req.params[0]?.ID ?? req.params[0];
      const { percentage } = req.data;
      if (!percentage || percentage <= 0 || percentage > 50) {
        return req.error(400, 'Discount must be between 1 and 50.');
      }
      const items = await SELECT.from(SalesOrderItems).where({ order_ID: id });
      for (const item of items) {
        const newPrice = Number((item.netPrice * (100 - percentage) / 100).toFixed(2));
        await UPDATE(SalesOrderItems).set({ netPrice: newPrice }).where({ ID: item.ID });
      }
      req.info(`Applied ${percentage}% discount.`);
    });

    return super.init();
  }
};