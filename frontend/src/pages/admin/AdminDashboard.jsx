import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  CheckCircle,
  Users,
  RefreshCw,
  LogOut,
} from "lucide-react";
import { useAdmin } from "../../context/AdminContext";
import reservationApi from "../../services/reservationApi";
import "./AdminDashboard.css";
import { getBills } from "../../services/billApi";
function AdminDashboard() {
  const { admin, logout } = useAdmin();

  const [reservations, setReservations] = useState([]);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState("All");

  // Fetch reservations
  const fetchReservations = async () => {
  try {
    setLoading(true);
    setError("");

    const [reservationResponse, billResponse] = await Promise.all([
      reservationApi.get("/admin"),
      getBills(),
    ]);

    setReservations(reservationResponse.data.reservations || []);
    setBills(billResponse.bills || []);
  } catch (err) {
    setError(
      err.response?.data?.message ||
      err.message ||
      "Unable to load dashboard data."
    );
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchReservations();
  }, []);

  // Dashboard statistics
  const totalReservations = reservations.length;

  const pendingReservations = reservations.filter(
    (item) => item.status === "Pending",
  ).length;

  const confirmedReservations = reservations.filter(
    (item) => item.status === "Confirmed",
  ).length;

  const totalGuests = reservations.reduce(
    (total, item) => total + Number(item.guests || 0),
    0,
  );
   const totalBills = bills.length;

const paidBills = bills.filter(
  (bill) => bill.paymentStatus === "Paid"
).length;

const totalRevenue = bills
  .filter((bill) => bill.paymentStatus === "Paid")
  .reduce(
    (total, bill) => total + Number(bill.totalAmount || 0),
    0
  );

  const stats = [
    {
      title: "Total Reservations",
      value: totalReservations,
      icon: CalendarDays,
    },
    {
      title: "Pending",
      value: pendingReservations,
      icon: Clock,
    },
    {
      title: "Confirmed",
      value: confirmedReservations,
      icon: CheckCircle,
    },
    {
      title: "Total Guests",
      value: totalGuests,
      icon: Users,
    },
    {
  title: "Total Bills",
  value: totalBills,
  icon: CalendarDays,
},
{
  title: "Paid Bills",
  value: paidBills,
  icon: CheckCircle,
},
{
  title: "Collected Revenue",
  value: `Rs. ${totalRevenue.toLocaleString("en-IN")}`,
  icon: Users,
},
  ];

 

  // Update reservation status
  const handleStatusChange = async (reservationId, newStatus) => {
    try {
      setUpdatingId(reservationId);

      const response = await reservationApi.patch(`/${reservationId}/status`, {
        status: newStatus,
      });

      const updatedReservation = response.data.reservation;

      setReservations((previous) =>
        previous.map((item) =>
          item._id === reservationId ? updatedReservation : item,
        ),
      );

      setSelectedReservation((previous) =>
        previous?._id === reservationId ? updatedReservation : previous,
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to update reservation status.",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Update payment status
  const handlePaymentStatusChange = async (reservationId, newPaymentStatus) => {
    try {
      setUpdatingId(reservationId);

      const response = await reservationApi.patch(
        `/${reservationId}/payment-status`,
        { paymentStatus: newPaymentStatus },
      );

      const updatedReservation = response.data.reservation;

      setReservations((previous) =>
        previous.map((item) =>
          item._id === reservationId ? updatedReservation : item,
        ),
      );

      setSelectedReservation((previous) =>
        previous?._id === reservationId ? updatedReservation : previous,
      );
    } catch (err) {
      alert(err.response?.data?.message || "Unable to update payment status.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete reservation
  const handleDeleteReservation = async (reservationId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this reservation? This action cannot be undone.",
    );

    if (!confirmed) return;

    try {
      setUpdatingId(reservationId);

      await reservationApi.delete(`/${reservationId}`);

      setReservations((previous) =>
        previous.filter((item) => item._id !== reservationId),
      );

      setSelectedReservation((previous) =>
        previous?._id === reservationId ? null : previous,
      );

      alert("Reservation deleted successfully.");
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete reservation.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Logout
  const handleLogout = () => {
    logout();
    window.location.href = "/admin/login";
  };

  // Search and filters
  const filteredReservations = reservations.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesPaymentStatus =
      paymentStatusFilter === "All" ||
      item.paymentStatus === paymentStatusFilter;

    const matchesSearch =
      (item.name || "").toLowerCase().includes(search) ||
      (item.phone || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    const matchesDate =
      !dateFilter ||
      new Date(item.date).toISOString().split("T")[0] === dateFilter;

    return (
      matchesSearch && matchesStatus && matchesDate && matchesPaymentStatus
    );
  });

  return (
    <div className="admin-dashboard">
      
{/* Topbar */}
<header className="admin-topbar">
  <div className="admin-brand">
    <h2>THE JUNGLE</h2>
    <span>ADMINISTRATION PANEL</span>
  </div>

  <nav className="admin-nav-links">
    <NavLink
      to="/admin/dashboard"
      className={({ isActive }) =>
        isActive ? "admin-nav-link active" : "admin-nav-link"
      }
    >
      Dashboard
    </NavLink>

    <NavLink
      to="/admin/menu"
      className={({ isActive }) =>
        isActive ? "admin-nav-link active" : "admin-nav-link"
      }
    >
      Menu Management
    </NavLink>
    <NavLink
  to="/admin/billing"
  className="admin-nav-link"
>
  Billing
</NavLink>
  </nav>

  <div className="admin-topbar-right">
    <span>Welcome, {admin?.name || "Admin"}</span>

    <button onClick={handleLogout}>
      <LogOut size={17} />
      Logout
    </button>
  </div>
</header>


      <main className="admin-dashboard-content">
        {/* Page heading */}
        <div className="admin-page-heading">
          <div>
            <span>OVERVIEW</span>
            <h1>Dashboard</h1>
            <p>Manage your restaurant reservations.</p>
          </div>

          <button
            className="admin-refresh-button"
            onClick={fetchReservations}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Statistics */}
        <section className="admin-stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article className="admin-stat-card" key={stat.title}>
                <div>
                  <span>{stat.title}</span>
                  <h2>{stat.value}</h2>
                </div>

                <div className="admin-stat-icon">
                  <Icon size={23} />
                </div>
              </article>
            );
          })}
        </section>

        {/* Reservations */}
        <section className="admin-reservations-section">
          <div className="admin-section-heading">
            <div>
              <h2>Recent Reservations</h2>
              <p>Latest customer booking requests.</p>
            </div>

            {/* Search and filters */}
            
{/* Search and filters */}
<div className="admin-filter-bar">
  {/* Search */}
  <div className="admin-search-box">
    <input
      type="text"
      placeholder="Search by customer name or phone..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>

  {/* Reservation status */}
  <select
    className="admin-status-filter"
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="All">All Reservations</option>
    <option value="Pending">Pending</option>
    <option value="Confirmed">Confirmed</option>
    <option value="Completed">Completed</option>
    <option value="Cancelled">Cancelled</option>
  </select>

  {/* Payment status */}
  <select
    className="admin-status-filter"
    value={paymentStatusFilter}
    onChange={(e) => setPaymentStatusFilter(e.target.value)}
  >
    <option value="All">All Payment Statuses</option>
    <option value="Pending">Pending Payments</option>
    <option value="Paid">Paid Payments</option>
    <option value="Failed">Failed Payments</option>
    <option value="Refunded">Refunded Payments</option>
  </select>

  {/* Reservation date */}
  <input
    type="date"
    className="admin-date-filter"
    value={dateFilter}
    onChange={(e) => setDateFilter(e.target.value)}
    aria-label="Filter reservations by date"
  />
</div>

          </div>

          {loading ? (
            <p className="admin-message">Loading reservations...</p>
          ) : error ? (
            <p className="admin-error">{error}</p>
          ) : reservations.length === 0 ? (
            <p className="admin-message">No reservations found.</p>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-reservations-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Phone</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Guests</th>
                    <th>Payment</th>
                    <th>Payment Status</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredReservations.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="admin-message">
                        No reservations match your search or filters.
                      </td>
                    </tr>
                  ) : (
                    filteredReservations.map((item) => (
                      <tr key={item._id}>
                        <td>{item.name}</td>
                        <td>{item.phone}</td>
                        <td>{new Date(item.date).toLocaleDateString()}</td>
                        <td>{item.time}</td>
                        <td>{item.guests}</td>

                        {/* Payment method */}
                        <td>{item.paymentMethod}</td>

                        {/* Payment status */}
                        <td>
                          <select
                            className={`admin-status-select admin-payment-${(
                              item.paymentStatus || "Pending"
                            ).toLowerCase()}`}
                            value={item.paymentStatus || "Pending"}
                            onChange={(e) =>
                              handlePaymentStatusChange(
                                item._id,
                                e.target.value,
                              )
                            }
                            disabled={updatingId === item._id}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Paid">Paid</option>
                            <option value="Failed">Failed</option>
                            <option value="Refunded">Refunded</option>
                          </select>
                        </td>

                        {/* Reservation status */}
                        <td>
                          <select
                            className={`admin-status-select admin-status-${item.status.toLowerCase()}`}
                            value={item.status}
                            disabled={updatingId === item._id}
                            onChange={(event) =>
                              handleStatusChange(item._id, event.target.value)
                            }
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>

                        {/* Actions */}
                        <td>
                          <div className="admin-action-buttons">
                            <button
                              className="admin-view-button"
                              onClick={() => setSelectedReservation(item)}
                            >
                              View Details
                            </button>

                            <button
                              className="admin-delete-button"
                              disabled={updatingId === item._id}
                              onClick={() => handleDeleteReservation(item._id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Reservation details modal */}
        {selectedReservation && (
          <div
            className="admin-modal-overlay"
            onClick={() => setSelectedReservation(null)}
          >
            <div
              className="admin-details-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="admin-modal-header">
                <div>
                  <span>RESERVATION DETAILS</span>
                  <h2>{selectedReservation.name}</h2>
                </div>

                <button
                  onClick={() => setSelectedReservation(null)}
                  aria-label="Close reservation details"
                >
                  &times;
                </button>
              </div>

              <div className="admin-modal-details">
                <p>
                  <strong>Phone:</strong> {selectedReservation.phone}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {selectedReservation.email || "Not provided"}
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(selectedReservation.date).toLocaleDateString()}
                </p>

                <p>
                  <strong>Time:</strong> {selectedReservation.time}
                </p>

                <p>
                  <strong>Guests:</strong> {selectedReservation.guests}
                </p>

                <p>
                  <strong>Occasion:</strong>{" "}
                  {selectedReservation.occasion || "Regular Dining"}
                </p>

                <p>
                  <strong>Package:</strong>{" "}
                  {selectedReservation.packageName || "None"}
                </p>

                <p>
                  <strong>Payment Method:</strong>{" "}
                  {selectedReservation.paymentMethod}
                </p>

                <p>
                  <strong>Payment Status:</strong>{" "}
                  {selectedReservation.paymentStatus}
                </p>

                <p>
                  <strong>Booking Status:</strong> {selectedReservation.status}
                </p>

                <p>
                  <strong>Special Requests:</strong>{" "}
                  {selectedReservation.message || "None"}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
