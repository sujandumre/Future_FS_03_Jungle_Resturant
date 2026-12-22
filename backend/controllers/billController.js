
const Bill = require("../models/Bill");
const Reservation = require("../models/Reservation");

// Create a new bill
const createBill = async (req, res) => {
  try {
    const {
      customerName,
      customerPhone,
      billingType,
      reservation,
      items,
      discountAmount = 0,
      taxRate = 0,
      paymentMethod = "Cash",
      notes = "",
    } = req.body;

    if (!customerName || !billingType || !items?.length) {
      return res.status(400).json({
        success: false,
        message: "Customer name, billing type, and items are required.",
      });
    }

    if (!["Reservation", "WalkIn"].includes(billingType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid billing type.",
      });
    }

    if (billingType === "Reservation") {
      if (!reservation) {
        return res.status(400).json({
          success: false,
          message: "Reservation ID is required.",
        });
      }

      const existingReservation = await Reservation.findById(reservation);

      if (!existingReservation) {
        return res.status(404).json({
          success: false,
          message: "Reservation not found.",
        });
      }
    }

    // Validate and calculate bill items on the server
    const billItems = items.map((item) => {
      const quantity = Number(item.quantity);
      const unitPrice = Number(item.unitPrice);

      if (
        !item.itemName?.trim() ||
        !["Food", "Drink", "Package"].includes(item.itemType) ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        !Number.isFinite(unitPrice) ||
        unitPrice < 0
      ) {
        throw new Error("Invalid bill item details.");
      }

      return {
        itemName: item.itemName.trim(),
        itemType: item.itemType,
        quantity,
        unitPrice,
        totalPrice: quantity * unitPrice,
      };
    });


    // Prevent duplicate bills for the same reservation
if (billingType === "Reservation" && reservation) {
  const existingBill = await Bill.findOne({
    reservation,
    billStatus: { $ne: "Cancelled" },
  });

  if (existingBill) {
    return res.status(409).json({
      success: false,
      message: "A bill already exists for this reservation.",
      existingBillId: existingBill._id,
      invoiceNumber: existingBill.invoiceNumber,
    });
  }
}

    const subtotal = billItems.reduce(
      (total, item) => total + item.totalPrice,
      0
    );

    const discount = Number(discountAmount);
    const tax = Number(taxRate);

    if (
      !Number.isFinite(discount) ||
      discount < 0 ||
      discount > subtotal ||
      !Number.isFinite(tax) ||
      tax < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid discount or tax rate.",
      });
    }

    const taxableAmount = subtotal - discount;
    const taxAmount = Number(((taxableAmount * tax) / 100).toFixed(2));
    const totalAmount = Number((taxableAmount + taxAmount).toFixed(2));

    const bill = await Bill.create({
      invoiceNumber: `INV-${Date.now()}`,
      customerName: customerName.trim(),
      customerPhone: customerPhone || "",
      billingType,
      reservation: billingType === "Reservation" ? reservation : null,
      items: billItems,
      subtotal,
      discountAmount: discount,
      taxRate: tax,
      taxAmount,
      totalAmount,
      paymentMethod,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Bill created successfully.",
      bill,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all bills
const getBills = async (req, res) => {
  try {
    const bills = await Bill.find()
      .populate("reservation", "name phone date time")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bills.length,
      bills,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to retrieve bills.",
    });
  }
};

// Get a single bill by ID
const getBillById = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate("reservation", "name phone date time");

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: "Bill not found.",
      });
    }

    res.status(200).json({
      success: true,
      bill,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to retrieve bill.",
    });
  }
};


// Update bill payment status
const updateBillPaymentStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body;

    const allowedStatuses = [
      "Pending",
      "Paid",
      "Failed",
      "Refunded",
    ];

    if (!allowedStatuses.includes(paymentStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment status.",
      });
    }

    const bill = await Bill.findById(req.params.id);

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: "Bill not found.",
      });
    }

    if (bill.billStatus === "Cancelled" && paymentStatus !== "Refunded") {
      return res.status(400).json({
        success: false,
        message: "Cancelled bills cannot receive payment updates.",
      });
    }

    bill.paymentStatus = paymentStatus;

    await bill.save();

    res.status(200).json({
      success: true,
      message: "Payment status updated successfully.",
      bill,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



module.exports = {
  createBill,
  getBills,
  getBillById,
  updateBillPaymentStatus,
};
