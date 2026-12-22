import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Utensils,
  Coffee,
  Package,
  X,
} from "lucide-react";

import {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "../../services/menuApi";

import "./MenuManagement.css";

const initialFormData = {
  name: "",
  description: "",
  category: "Food",
  price: "",
  image: "",
  isAvailable: true,
  isFeatured: false,
};

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [formData, setFormData] = useState(initialFormData);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const response = await getMenuItems();
      setMenuItems(response.menuItems || []);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load menu items."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const openAddForm = () => {
    setEditingId(null);
    setFormData(initialFormData);
    setError("");
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingId(item._id);
    setFormData({
      name: item.name,
      description: item.description,
      category: item.category,
      price: item.price,
      image: item.image || "",
      isAvailable: item.isAvailable,
      isFeatured: item.isFeatured,
    });
    setError("");
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const menuData = {
        ...formData,
        price: Number(formData.price),
      };

      if (editingId) {
        await updateMenuItem(editingId, menuData);
      } else {
        await createMenuItem(menuData);
      }

      setShowForm(false);
      setFormData(initialFormData);
      setEditingId(null);

      await fetchMenuItems();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save menu item."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this menu item?"
    );

    if (!confirmed) return;

    try {
      await deleteMenuItem(id);
      await fetchMenuItems();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete menu item."
      );
    }
  };

  const toggleAvailability = async (item) => {
    try {
      await updateMenuItem(item._id, {
        isAvailable: !item.isAvailable,
      });

      await fetchMenuItems();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update availability."
      );
    }
  };

  const toggleFeatured = async (item) => {
    try {
      await updateMenuItem(item._id, {
        isFeatured: !item.isFeatured,
      });

      await fetchMenuItems();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update featured status."
      );
    }
  };

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      filter === "All" || item.category === filter;

    return matchesSearch && matchesCategory;
  });

  const stats = {
    total: menuItems.length,
    food: menuItems.filter((item) => item.category === "Food").length,
    drinks: menuItems.filter((item) => item.category === "Drink").length,
    packages: menuItems.filter((item) => item.category === "Package").length,
  };

  const getCategoryIcon = (category) => {
    if (category === "Food") return <Utensils size={18} />;
    if (category === "Drink") return <Coffee size={18} />;
    return <Package size={18} />;
  };

  return (
    <div className="menu-management">
      <div className="menu-page-header">
        <div>
          <span className="menu-eyebrow">RESTAURANT MANAGEMENT</span>
          <h1>Menu Management</h1>
          <p>Manage your restaurant food, drinks and packages.</p>
        </div>

        <button className="menu-add-btn" onClick={openAddForm}>
          <Plus size={18} />
          Add Menu Item
        </button>
      </div>

      {error && <div className="menu-error">{error}</div>}

      <div className="menu-stats">
        <div className="menu-stat-card">
          <Utensils />
          <div>
            <span>Total Items</span>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="menu-stat-card">
          <Utensils />
          <div>
            <span>Food Items</span>
            <h2>{stats.food}</h2>
          </div>
        </div>

        <div className="menu-stat-card">
          <Coffee />
          <div>
            <span>Drinks</span>
            <h2>{stats.drinks}</h2>
          </div>
        </div>

        <div className="menu-stat-card">
          <Package />
          <div>
            <span>Packages</span>
            <h2>{stats.packages}</h2>
          </div>
        </div>
      </div>

      <div className="menu-toolbar">
        <div className="menu-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search menu items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Food">Food</option>
          <option value="Drink">Drinks</option>
          <option value="Package">Packages</option>
        </select>
      </div>

      <div className="menu-table-wrapper">
        <table className="menu-table">
          <thead>
            <tr>
              <th>Menu Item</th>
              <th>Category</th>
              <th>Price</th>
              <th>Availability</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="menu-empty">
                  Loading menu items...
                </td>
              </tr>
            ) : filteredItems.length === 0 ? (
              <tr>
                <td colSpan="6" className="menu-empty">
                  No menu items found.
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => (
                <tr key={item._id}>
                  <td>
                    <div className="menu-item-details">
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <div className="menu-item-placeholder">
                          {getCategoryIcon(item.category)}
                        </div>
                      )}

                      <div>
                        <strong>{item.name}</strong>
                        <small>{item.description}</small>
                      </div>
                    </div>
                  </td>

                  <td>{item.category}</td>

                  <td className="menu-price">
                    NPR {item.price.toLocaleString()}
                  </td>

                  <td>
                    <button
                      className={`menu-status ${
                        item.isAvailable ? "available" : "unavailable"
                      }`}
                      onClick={() => toggleAvailability(item)}
                    >
                      {item.isAvailable ? "Available" : "Unavailable"}
                    </button>
                  </td>

                  <td>
                    <button
                      className={`menu-featured ${
                        item.isFeatured ? "featured" : ""
                      }`}
                      onClick={() => toggleFeatured(item)}
                    >
                      {item.isFeatured ? "Featured" : "Not Featured"}
                    </button>
                  </td>

                  <td>
                    <div className="menu-actions">
                      <button
                        onClick={() => openEditForm(item)}
                        aria-label="Edit menu item"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)}
                        aria-label="Delete menu item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="menu-modal-overlay">
          <div className="menu-modal">
            <div className="menu-modal-header">
              <div>
                <span className="menu-eyebrow">MENU MANAGEMENT</span>
                <h2>{editingId ? "Edit Menu Item" : "Add Menu Item"}</h2>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="menu-form-group">
                <label>Item Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter item name"
                  required
                />
              </div>

              <div className="menu-form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter description"
                  required
                />
              </div>

              <div className="menu-form-row">
                <div className="menu-form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="Food">Food</option>
                    <option value="Drink">Drink</option>
                    <option value="Package">Package</option>
                  </select>
                </div>

                <div className="menu-form-group">
                  <label>Price (NPR)</label>
                  <input
                    type="number"
                    name="price"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                    required
                  />
                </div>
              </div>

              <div className="menu-form-group">
                <label>Image URL</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="Enter image URL"
                />
              </div>

              <div className="menu-form-checkboxes">
                <label>
                  <input
                    type="checkbox"
                    name="isAvailable"
                    checked={formData.isAvailable}
                    onChange={handleChange}
                  />
                  Available
                </label>

                <label>
                  <input
                    type="checkbox"
                    name="isFeatured"
                    checked={formData.isFeatured}
                    onChange={handleChange}
                  />
                  Featured Item
                </label>
              </div>

              <div className="menu-modal-actions">
                <button
                  type="button"
                  className="menu-cancel-btn"
                  onClick={() => setShowForm(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="menu-save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Item"
                    : "Save Item"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuManagement;