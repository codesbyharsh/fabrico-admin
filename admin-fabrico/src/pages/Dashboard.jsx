import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import UpdateCredentials from "../components/UpdateCredentials";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import AnalyticsCard from "../components/AnalyticsCard";
import PincodeForm from "../components/PincodeForm";
import PincodeList from "../components/PincodeList";
import Orders from "../components/Orders";
import Riders from "../components/Riders";


export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("products");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({
    totalProducts: 0,
    outOfStock: 0,
    categories: {},
  });
  const [pincodes, setPincodes] = useState([]);

  // Rider management state
const [riders, setRiders] = useState([]);
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [name, setName] = useState("");
const [editingRiderId, setEditingRiderId] = useState(null);


  useEffect(() => {
    if (activeTab === "dashboard") {
      axios
        .get(`${import.meta.env.VITE_API_URL}/api/pincodes`)
        .then((res) => setPincodes(res.data))
        .catch(console.error);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchDashboardStats();
     fetchRiders();
  }, []);

  const fetchRiders = async () => {
  try {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/riders`);
    setRiders(res.data);
  } catch (err) {
    console.error(err);
  }
};

const handleAddRider = async (e) => {
  e.preventDefault();
  try {
    if (editingRiderId) {
      // Edit existing rider
      const res = await axios.put(`${import.meta.env.VITE_API_URL}/api/riders/${editingRiderId}`, {
        username,
        password,
        name,
      });
      setRiders(prev => prev.map(r => (r._id === editingRiderId ? res.data : r)));
      setEditingRiderId(null); // Reset editing state
    } else {
      // Add new rider
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/riders`, {
        username,
        password,
        name,
      });
      setRiders(prev => [...prev, res.data]);
    }

    // Reset fields after add or edit
    setUsername("");
    setPassword("");
    setName("");
  } catch (err) {
    console.error(err);
  }
};


const handleDeleteRider = async (id) => {
  try {
    await axios.delete(`${import.meta.env.VITE_API_URL}/api/riders/${id}`);
    setRiders(prev => prev.filter(r => r._id !== id));
  } catch (err) {
    console.error(err);
  }
};

const handleEditRider = (rider) => {
  setEditingRiderId(rider._id);
  setUsername(rider.username);
  setPassword(rider.password); 
};


  const fetchDashboardStats = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/products/stats`
      );
      setStats(response.data);
    } catch (err) {
      console.error("Error fetching stats:", err);
      setStats({
        totalProducts: 0,
        outOfStock: 0,
        categories: {},
        recentActivity: [],
      });
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/logout`);
      localStorage.removeItem("admin");
      navigate("/");
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <div className="min-h-screen  flex">
      {/* ====== Desktop Sidebar ====== */}
      <div className="hidden md:flex md:flex-col md:fixed md:inset-y-0 md:left-0 md:w-64 bg-indigo-700 text-white z-20">
        <div className="flex items-center justify-between h-16 px-4 border-b border-indigo-600">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
        </div>
        <nav className="p-4 space-y-2">
          {[
            { tab: "dashboard", label: "Dashboard" },
            { tab: "products", label: "Products" },
            { tab: "orders", label: "Orders" },
            { tab: "settings", label: "Settings" },
          ].map(({ tab, label }) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center w-full p-3 rounded-lg transition ${
                activeTab === tab ? "bg-indigo-600" : "hover:bg-indigo-600"
              }`}
            >
              <span className="mr-3">📌</span>
              {label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 w-full p-4">
          <button
            onClick={handleLogout}
            className="flex items-center w-full p-3 rounded-lg bg-indigo-800 hover:bg-indigo-900 transition"
          >
            <span className="mr-3">🚪</span>
            Logout
          </button>
        </div>
      </div>

      {/* ====== Mobile Header ====== */}
      <header className="md:hidden bg-white shadow-sm fixed top-0 left-0 right-0 z-10">
        <div className="px-4 py-3 flex justify-between items-center">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-md text-gray-700"
          >
            {/* Hamburger */}
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
          <div className="w-6"></div>
        </div>
      </header>

      {/* ====== Mobile Sidebar (Top Dropdown) ====== */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black opacity-50"
            onClick={() => setSidebarOpen(false)}
          ></div>

          {/* Menu Panel */}
          <div className="absolute top-0 left-0 right-0 bg-indigo-700 text-white rounded-b-lg shadow-lg p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Menu</h2>
              <button onClick={() => setSidebarOpen(false)}>
                {/* Close Icon */}
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col space-y-2">
              {[
                { tab: "dashboard", label: "Dashboard" },
                { tab: "products", label: "Products" },
                { tab: "orders", label: "Orders" },
                { tab: "settings", label: "Settings" },
              ].map(({ tab, label }) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setSidebarOpen(false);
                  }}
                  className={`w-full text-left p-3 rounded-lg transition ${
                    activeTab === tab ? "bg-indigo-600" : "hover:bg-indigo-600"
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="w-full text-left p-3 rounded-lg bg-indigo-800 hover:bg-indigo-900 transition"
              >
                Logout
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* ====== Main Content ====== */}
      <main className="flex-1 md:ml-64 p-4 md:p-6 mt-14 md:mt-0">
        {activeTab === "orders" && (
          <div className="bg-white rounded-xl shadow p-6">
            <Orders />
          </div>
        )}

 


        {/* Pincode Management */}
        {activeTab === "pincodes" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Pincode Management</h2>
            <div className="bg-white rounded-xl shadow p-6">
              <PincodeForm
                onSaved={() =>
                  axios
                    .get(`${import.meta.env.VITE_API_URL}/api/pincodes`)
                    .then((r) => setPincodes(r.data))
                }
              />
            </div>
            <div className="bg-white rounded-xl shadow p-6">
              <PincodeList
                pincodes={pincodes}
                onDeleted={(id) => setPincodes((p) => p.filter((x) => x._id !== id))}
              />
            </div>
          </div>
        )}

        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Analytics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
              <AnalyticsCard
                title="Total Products"
                value={stats.totalProducts}
                icon="📦"
                trend="up"
                color="blue"
              />
              <AnalyticsCard
                title="Categories"
                value={Object.keys(stats.categories).length}
                icon="🏷️"
                trend="neutral"
                color="green"
              />
            </div>

          
            {/* Pincode */}
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Pincode Management</h3>
              <PincodeForm
                onSaved={() =>
                  axios
                    .get(`${import.meta.env.VITE_API_URL}/api/pincodes`)
                    .then((res) => setPincodes(res.data))
                }
              />
              <div className="mt-6">
                <PincodeList
                  pincodes={pincodes}
                  onDeleted={(id) => setPincodes((p) => p.filter((x) => x._id !== id))}
                />
              </div>
            </div>

        

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {stats.recentActivity?.length > 0 ? (
                  stats.recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-start p-3 hover:bg-gray-50 rounded-lg transition"
                    >
                      <div className="bg-blue-100 p-2 rounded-full mr-3">
                        <span className="text-blue-600">📝</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <p className="font-medium">{activity.name}</p>
                          <span className="text-xs text-gray-500">
                            {new Date(activity.updatedAt).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <div className="flex justify-between mt-1">
                          <p className="text-sm text-gray-600">
                            Colors: {activity.colors}
                          </p>
                          <p className="text-sm text-gray-600">
                            Stock: {activity.stock}
                          </p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(activity.updatedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">No recent activity</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Products */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Product Management</h2>
              <button
                onClick={() =>
                  window.scrollTo({
                    top: document.querySelector("#product-form").offsetTop,
                    behavior: "smooth",
                  })
                }
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                Add Product
              </button>
            </div>
            <div className="bg-white rounded-xl shadow p-6" id="product-form">
              <ProductForm />
            </div>
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-xl font-semibold mb-4">All Products</h3>
              <ProductList />
            </div>
          </div>
        )}

        {/* Settings */}
        {activeTab === "settings" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow p-6">
              <UpdateCredentials />
            </div>
           
            
          </div>
        )}
      </main>
    </div>
  );
}
