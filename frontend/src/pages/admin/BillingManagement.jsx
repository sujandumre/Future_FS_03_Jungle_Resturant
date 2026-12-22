
import { useEffect, useMemo, useState } from "react";
import {
  Receipt,
  Plus,
  Search,
  Trash2,
  Eye,
  X,
  Printer,
  RefreshCw,
  ShoppingBag,
  DollarSign,
  Clock,
  CheckCircle,
} from "lucide-react";

import { getMenuItems } from "../../services/menuApi";
import {
  createBill,
  getBills,
    updateBillPaymentStatus,
} from "../../services/billApi";
import { getAllReservations } from "../../services/reservationApi";
import "./BillingManagement.css";

const initialForm = {
  customerName: "",
  customerPhone: "",
  billingType: "WalkIn",
  reservation: "",
  discountAmount: 0,
  taxRate: 0,
  paymentMethod: "Cash",
  notes: "",
};

const BillingManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [bills, setBills] = useState([]);
  const [reservations, setReservations] = useState([]);

  const [formData, setFormData] = useState(initialForm);
  const [billItems, setBillItems] = useState([]);

  const [search, setSearch] = useState("");
const [statusFilter, setStatusFilter] = useState("All");
const [billingTypeFilter, setBillingTypeFilter] = useState("All");
const [startDate, setStartDate] = useState("");
const [endDate, setEndDate] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    loadBillingData();
  }, []);

  const handleReservationSelect = (e) => {
  const reservationId = e.target.value;

  const selectedReservation = reservations.find(
    (reservation) => reservation._id === reservationId
  );

  setFormData((prev) => ({
    ...prev,
    reservation: reservationId,
    customerName: selectedReservation?.name || "",
    customerPhone: selectedReservation?.phone || "",
  }));
};


  const loadBillingData = async () => {
    try {
      setLoading(true);
      setError("");

      const [menuResponse, billResponse, reservationResponse] =
  await Promise.all([
    getMenuItems(),
    getBills(),
    getAllReservations(),
  ]);

setReservations(reservationResponse.reservations || []);

      setMenuItems(
        (menuResponse.menuItems || []).filter(
          (item) => item.isAvailable
        )
      );

      setBills(billResponse.bills || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load billing information."
      );
    } finally {
      setLoading(false);
    }
  };

  const subtotal = useMemo(() => {
    return billItems.reduce(
      (total, item) => total + item.unitPrice * item.quantity,
      0
    );
  }, [billItems]);

  const discount = Math.min(
    Math.max(Number(formData.discountAmount) || 0, 0),
    subtotal
  );

  const taxableAmount = subtotal - discount;

  const taxAmount =
    (taxableAmount * (Number(formData.taxRate) || 0)) / 100;

  const totalAmount = taxableAmount + taxAmount;

  const updateField = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addItem = (menuItem) => {
    setBillItems((prev) => {
      const existing = prev.find(
        (item) => item.menuId === menuItem._id
      );

      if (existing) {
        return prev.map((item) =>
          item.menuId === menuItem._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prev,
        {
          menuId: menuItem._id,
          itemName: menuItem.name,
          itemType: menuItem.category,
          unitPrice: Number(menuItem.price),
          quantity: 1,
        },
      ];
    });
  };

  const updateQuantity = (menuId, quantity) => {
    const parsedQuantity = Number(quantity);

    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 1) {
      return;
    }

    setBillItems((prev) =>
      prev.map((item) =>
        item.menuId === menuId
          ? { ...item, quantity: parsedQuantity }
          : item
      )
    );
  };

  const removeItem = (menuId) => {
    setBillItems((prev) =>
      prev.filter((item) => item.menuId !== menuId)
    );
  };

  const resetForm = () => {
    setFormData(initialForm);
    setBillItems([]);
    setShowModal(false);
    setError("");
  };

  const handleCreateBill = async (e) => {
    e.preventDefault();

    if (!formData.customerName.trim()) {
      setError("Customer name is required.");
      return;
    }

    if (billItems.length === 0) {
      setError("Please add at least one menu item.");
      return;
    }

    if (
      formData.billingType === "Reservation" &&
      !formData.reservation
    ) {
      setError("Please enter a reservation ID.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload = {
        ...formData,
        discountAmount: Number(formData.discountAmount) || 0,
        taxRate: Number(formData.taxRate) || 0,
        items: billItems.map((item) => ({
          itemName: item.itemName,
          itemType: item.itemType,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
      };

      await createBill(payload);

      await loadBillingData();

      resetForm();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create bill."
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePaymentStatusChange = async (billId, newStatus) => {
  try {
    setError("");

    await updateBillPaymentStatus(billId, newStatus);

    await loadBillingData();

    // Refresh the invoice modal if it is currently open
    if (selectedBill?._id === billId) {
      setSelectedBill((prev) =>
        prev ? { ...prev, paymentStatus: newStatus } : null
      );
    }
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Unable to update payment status."
    );
  }
};

  const filteredBills = bills.filter((bill) => {
  const searchTerm = search.toLowerCase();

  const matchesSearch =
    bill.customerName?.toLowerCase().includes(searchTerm) ||
    bill.invoiceNumber?.toLowerCase().includes(searchTerm) ||
    bill.customerPhone?.includes(search);

  const matchesStatus =
    statusFilter === "All" ||
    bill.paymentStatus === statusFilter;

  const matchesBillingType =
    billingTypeFilter === "All" ||
    bill.billingType === billingTypeFilter;

  const billDate = new Date(bill.createdAt);

  const matchesStartDate =
    !startDate ||
    billDate >= new Date(`${startDate}T00:00:00`);

  const matchesEndDate =
    !endDate ||
    billDate <= new Date(`${endDate}T23:59:59.999`);

  return (
    matchesSearch &&
    matchesStatus &&
    matchesBillingType &&
    matchesStartDate &&
    matchesEndDate
  );
});

  const formatCurrency = (amount) =>
    `Rs. ${Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const stats = {
    total: bills.length,
    paid: bills.filter((bill) => bill.paymentStatus === "Paid").length,
    pending: bills.filter(
      (bill) => bill.paymentStatus === "Pending"
    ).length,
    revenue: bills
      .filter((bill) => bill.paymentStatus === "Paid")
      .reduce((total, bill) => total + bill.totalAmount, 0),
  };

  
const printBill = (bill) => {
  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    setError("Please allow pop-ups to print invoices.");
    return;
  }

  // Prevent customer or item text from injecting HTML.
  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    })[char]);

  const itemsHTML = bill.items
    .map(
      (item) => `
        <tr>
          <td>${escapeHTML(item.itemName)}</td>
          <td>${item.quantity}</td>
          <td>${formatCurrency(item.unitPrice)}</td>
          <td>${formatCurrency(item.totalPrice)}</td>
        </tr>
      `
    )
    .join("");

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${escapeHTML(bill.invoiceNumber)}</title>

      <style>
        * {
          box-sizing: border-box;
        }

        body {
          font-family: Arial, sans-serif;
          padding: 35px;
          color: #26352c;
          max-width: 850px;
          margin: auto;
        }

        .header {
          text-align: center;
          border-bottom: 3px solid #c5a46d;
          padding-bottom: 20px;
        }

        .header h1 {
          color: #10251d;
          font-size: 30px;
          margin: 0;
          letter-spacing: 3px;
        }

        .header p {
          margin: 7px 0;
          color: #777;
          font-size: 13px;
        }

        .invoice-title {
          margin-top: 22px;
          font-size: 22px;
          color: #10251d;
          letter-spacing: 2px;
        }

        .details {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          margin: 30px 0;
        }

        .details h3 {
          color: #a17d42;
          font-size: 12px;
          text-transform: uppercase;
        }

        .details p {
          font-size: 13px;
          margin: 8px 0;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }

        th {
          background: #10251d;
          color: white;
          padding: 13px;
          text-align: left;
          font-size: 12px;
        }

        td {
          padding: 13px;
          border-bottom: 1px solid #e5e3dc;
          font-size: 13px;
        }

        .totals {
          margin-top: 25px;
          margin-left: auto;
          width: 280px;
        }

        .totals p {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
        }

        .grand-total {
          border-top: 2px solid #c5a46d;
          padding-top: 12px;
          font-size: 19px !important;
          color: #10251d;
          font-weight: bold;
        }

        .payment {
          margin-top: 30px;
          padding: 15px;
          background: #f8f7f3;
          border-left: 4px solid #c5a46d;
        }

        .payment p {
          font-size: 13px;
          margin: 8px 0;
        }

        .footer {
          text-align: center;
          border-top: 1px solid #ddd;
          margin-top: 45px;
          padding-top: 20px;
          color: #777;
          font-size: 12px;
        }

        @media print {
          body {
            padding: 15px;
          }

          @page {
            margin: 15mm;
          }
        }
      </style>
    </head>

    <body>

      <div class="header">
        <h1>THE JUNGLE</h1>
        <p>RESTAURANT & BAR</p>
        <p>Waling 10 Naya Bazar, Syangja, Nepal</p>
        <p>Phone: +977 9849946178</p>
        <h2 class="invoice-title">INVOICE</h2>
      </div>

      <div class="details">
        <div>
          <h3>Bill To</h3>
          <p><strong>${escapeHTML(bill.customerName)}</strong></p>
          <p>Phone: ${escapeHTML(bill.customerPhone || "-")}</p>
        </div>

        <div>
          <h3>Invoice Details</h3>
          <p>Invoice: ${escapeHTML(bill.invoiceNumber)}</p>
          <p>Date: ${new Date(bill.createdAt).toLocaleDateString()}</p>
          <p>Type: ${escapeHTML(bill.billingType)}</p>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Unit Price</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          ${itemsHTML}
        </tbody>
      </table>

      <div class="totals">
        <p>
          <span>Subtotal</span>
          <strong>${formatCurrency(bill.subtotal)}</strong>
        </p>

        <p>
          <span>Discount</span>
          <strong>${formatCurrency(bill.discountAmount)}</strong>
        </p>

        <p>
          <span>Tax</span>
          <strong>${formatCurrency(bill.taxAmount)}</strong>
        </p>

        <p class="grand-total">
          <span>Total</span>
          <strong>${formatCurrency(bill.totalAmount)}</strong>
        </p>
      </div>

      <div class="payment">
        <p><strong>Payment Method:</strong>
          ${escapeHTML(bill.paymentMethod)}
        </p>

        <p><strong>Payment Status:</strong>
          ${escapeHTML(bill.paymentStatus)}
        </p>
      </div>

      <div class="footer">
        <p><strong>Thank you for visiting The Jungle!</strong></p>
        <p>We look forward to welcoming you again.</p>
        <p>THE JUNGLE RESTAURANT & BAR</p>
      </div>

      <script>
        window.onload = () => {
          window.print();
        };
      <\/script>

    </body>
    </html>
  `);

  printWindow.document.close();
};


  return (
    <div className="billing-management">

      {/* Header */}
      <div className="billing-page-header">
        <div>
          <span className="billing-eyebrow">
            FINANCIAL MANAGEMENT
          </span>
          <h1>Billing Management</h1>
          <p>Manage customer bills, payments and invoices.</p>
        </div>

        <button
          className="billing-add-btn"
          onClick={() => {
            setError("");
            setShowModal(true);
          }}
        >
          <Plus size={17} />
          Create New Bill
        </button>
      </div>

      {error && (
        <div className="billing-error">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="billing-stats">
        <div className="billing-stat-card">
          <Receipt />
          <div>
            <span>Total Bills</span>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="billing-stat-card">
          <CheckCircle />
          <div>
            <span>Paid Bills</span>
            <h2>{stats.paid}</h2>
          </div>
        </div>

        <div className="billing-stat-card">
          <Clock />
          <div>
            <span>Pending Bills</span>
            <h2>{stats.pending}</h2>
          </div>
        </div>

        <div className="billing-stat-card">
          <DollarSign />
          <div>
            <span>Collected Revenue</span>
            <h2>{formatCurrency(stats.revenue)}</h2>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="billing-toolbar">
        <div className="billing-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search invoice, customer or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="billing-date-filters">
  <input
    type="date"
    value={startDate}
    onChange={(e) => setStartDate(e.target.value)}
    title="Start date"
  />

  <input
    type="date"
    value={endDate}
    min={startDate || undefined}
    onChange={(e) => setEndDate(e.target.value)}
    title="End date"
  />
</div>

        <div className="billing-toolbar-actions">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Payment Status</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
            <option value="Refunded">Refunded</option>
          </select>

          <select
  value={billingTypeFilter}
  onChange={(e) => setBillingTypeFilter(e.target.value)}
>
  <option value="All">All Billing Types</option>
  <option value="WalkIn">Walk-in</option>
  <option value="Reservation">Reservation</option>
</select>


          <button
            className="billing-refresh-btn"
            onClick={loadBillingData}
            title="Refresh bills"
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      {/* Bills Table */}
      <div className="billing-table-wrapper">
        <table className="billing-table">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="billing-empty">
                  Loading bills...
                </td>
              </tr>
            ) : filteredBills.length === 0 ? (
              <tr>
                <td colSpan="8" className="billing-empty">
                  No bills found.
                </td>
              </tr>
            ) : (
              filteredBills.map((bill) => (
                <tr key={bill._id}>
                  <td className="billing-invoice">
                    {bill.invoiceNumber}
                  </td>

                  <td>
                    <strong>{bill.customerName}</strong>
                    <small>{bill.customerPhone || "-"}</small>
                  </td>

                  <td>
                    {new Date(
                      bill.createdAt
                    ).toLocaleDateString()}
                  </td>

                  <td>{bill.billingType}</td>

                  <td className="billing-amount">
                    {formatCurrency(bill.totalAmount)}
                  </td>

                  <td>{bill.paymentMethod}</td>

                  <td>
  <select
    className={`billing-status-select ${bill.paymentStatus?.toLowerCase()}`}
    value={bill.paymentStatus}
    onChange={(e) =>
      handlePaymentStatusChange(bill._id, e.target.value)
    }
  >
    <option value="Pending">Pending</option>
    <option value="Paid">Paid</option>
    <option value="Failed">Failed</option>
    <option value="Refunded">Refunded</option>
  </select>
</td>

                  <td>
                    <div className="billing-actions">
                      <button
                        onClick={() => setSelectedBill(bill)}
                        title="View invoice"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => printBill(bill)}
                        title="Print invoice"
                      >
                        <Printer size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create Bill Modal */}
      {showModal && (
        <div
          className="billing-modal-overlay"
          onClick={resetForm}
        >
          <div
            className="billing-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="billing-modal-header">
              <div>
                <span className="billing-eyebrow">
                  NEW TRANSACTION
                </span>
                <h2>Create Customer Bill</h2>
              </div>

              <button onClick={resetForm}>
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleCreateBill}>
              <div className="billing-form-row">
                <div className="billing-form-group">
                  <label>Customer Name *</label>
                  <input
                    name="customerName"
                    value={formData.customerName}
                    onChange={updateField}
                    placeholder="Enter customer name"
                    required
                  />
                </div>

                <div className="billing-form-group">
                  <label>Phone Number</label>
                  <input
                    name="customerPhone"
                    value={formData.customerPhone}
                    onChange={updateField}
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div className="billing-form-group">
                <label>Billing Type *</label>
                <select
                  name="billingType"
                  value={formData.billingType}
                  onChange={updateField}
                >
                  <option value="WalkIn">Walk-in Customer</option>
                  <option value="Reservation">Reservation</option>
                </select>
              </div>

              {formData.billingType === "Reservation" && (
  <div className="billing-form-group">
    <label>Select Reservation *</label>

    <select
      name="reservation"
      value={formData.reservation}
      onChange={handleReservationSelect}
      required
    >
      <option value="">Choose a reservation</option>

      {reservations
        .filter((reservation) => reservation.status !== "Cancelled")
        .map((reservation) => (
          <option
            key={reservation._id}
            value={reservation._id}
          >
            {reservation.name} -{" "}
            {new Date(reservation.date).toLocaleDateString()} -{" "}
            {reservation.time} - {reservation.phone}
          </option>
        ))}
    </select>

    <small>
      Select an existing customer reservation.
    </small>
  </div>
)}

              {/* Menu Selection */}
              <div className="billing-section-heading">
                <h3>Select Menu Items</h3>
                <span>{menuItems.length} available items</span>
              </div>

              <div className="billing-menu-selection">
                {menuItems.length === 0 ? (
                  <p>No available menu items found.</p>
                ) : (
                  menuItems.map((item) => (
                    <button
                      type="button"
                      className="billing-menu-option"
                      key={item._id}
                      onClick={() => addItem(item)}
                    >
                      <span>
                        <strong>{item.name}</strong>
                        <small>{item.category}</small>
                      </span>
                      <b>{formatCurrency(item.price)}</b>
                      <Plus size={16} />
                    </button>
                  ))
                )}
              </div>

              {/* Selected Items */}
              <div className="billing-section-heading">
                <h3>Bill Items</h3>
                <span>{billItems.length} selected</span>
              </div>

              <div className="billing-selected-items">
                {billItems.length === 0 ? (
                  <p className="billing-no-items">
                    Select menu items to add them to this bill.
                  </p>
                ) : (
                  billItems.map((item) => (
                    <div
                      className="billing-selected-item"
                      key={item.menuId}
                    >
                      <div>
                        <strong>{item.itemName}</strong>
                        <small>
                          {formatCurrency(item.unitPrice)} each
                        </small>
                      </div>

                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(
                            item.menuId,
                            e.target.value
                          )
                        }
                      />

                      <strong>
                        {formatCurrency(
                          item.quantity * item.unitPrice
                        )}
                      </strong>

                      <button
                        type="button"
                        onClick={() => removeItem(item.menuId)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Calculations */}
              <div className="billing-calculation">
                <div className="billing-form-row">
                  <div className="billing-form-group">
                    <label>Discount (NPR)</label>
                    <input
                      type="number"
                      name="discountAmount"
                      min="0"
                      max={subtotal}
                      value={formData.discountAmount}
                      onChange={updateField}
                    />
                  </div>

                  <div className="billing-form-group">
                    <label>Tax Rate (%)</label>
                    <input
                      type="number"
                      name="taxRate"
                      min="0"
                      value={formData.taxRate}
                      onChange={updateField}
                    />
                  </div>
                </div>

                <div className="billing-total-row">
                  <span>Subtotal</span>
                  <strong>{formatCurrency(subtotal)}</strong>
                </div>

                <div className="billing-total-row">
                  <span>Discount</span>
                  <strong>- {formatCurrency(discount)}</strong>
                </div>

                <div className="billing-total-row">
                  <span>Tax</span>
                  <strong>{formatCurrency(taxAmount)}</strong>
                </div>

                <div className="billing-total-row grand-total">
                  <span>Total Amount</span>
                  <strong>{formatCurrency(totalAmount)}</strong>
                </div>
              </div>

              {/* Payment */}
              <div className="billing-form-row">
                <div className="billing-form-group">
                  <label>Payment Method</label>
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={updateField}
                  >
                    <option value="Cash">Cash</option>
                    <option value="eSewa">eSewa</option>
                    <option value="Khalti">Khalti</option>
                    <option value="QR">QR Payment</option>
                  </select>
                </div>
              </div>

              <div className="billing-form-group">
                <label>Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={updateField}
                  placeholder="Additional billing notes..."
                />
              </div>

              <div className="billing-modal-actions">
                <button
                  type="button"
                  className="billing-cancel-btn"
                  onClick={resetForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="billing-save-btn"
                  disabled={saving || billItems.length === 0}
                >
                  {saving ? "Creating..." : "Create Bill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Invoice Details Modal */}
      {selectedBill && (
        <div
          className="billing-modal-overlay"
          onClick={() => setSelectedBill(null)}
        >
          <div
            className="billing-modal billing-invoice-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="billing-modal-header">
              <div>
                <span className="billing-eyebrow">INVOICE DETAILS</span>
                <h2>{selectedBill.invoiceNumber}</h2>
              </div>

              <button onClick={() => setSelectedBill(null)}>
                <X size={19} />
              </button>
            </div>

            <div className="billing-invoice-info">
              <p>
                <strong>Customer:</strong>{" "}
                {selectedBill.customerName}
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                {selectedBill.customerPhone || "-"}
              </p>
              <p>
                <strong>Billing Type:</strong>{" "}
                {selectedBill.billingType}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(selectedBill.createdAt).toLocaleString()}
              </p>
            </div>

            <div className="billing-invoice-items">
              {selectedBill.items.map((item, index) => (
                <div key={index}>
                  <span>
                    {item.itemName} × {item.quantity}
                  </span>
                  <strong>{formatCurrency(item.totalPrice)}</strong>
                </div>
              ))}
            </div>

            <div className="billing-invoice-summary">
              <p>
                Subtotal: {formatCurrency(selectedBill.subtotal)}
              </p>
              <p>
                Discount: {formatCurrency(selectedBill.discountAmount)}
              </p>
              <p>
                Tax: {formatCurrency(selectedBill.taxAmount)}
              </p>
              <h3>
                Total: {formatCurrency(selectedBill.totalAmount)}
              </h3>
              <p>Payment: {selectedBill.paymentMethod}</p>
              <p>Status: {selectedBill.paymentStatus}</p>
            </div>

            <button
              className="billing-save-btn billing-print-btn"
              onClick={() => printBill(selectedBill)}
            >
              <Printer size={16} />
              Print Invoice
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingManagement;
