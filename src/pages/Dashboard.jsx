import React from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "./Dashboard.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

// Sample chart data
const chartData = [
  { name: "JAN", revenue: 20, total: 30 },
  { name: "FEB", revenue: 25, total: 32 },
  { name: "MAR", revenue: 15, total: 48 },
  { name: "APR", revenue: 18, total: 28 },
  { name: "MAY", revenue: 32, total: 42 },
  { name: "JUN", revenue: 17, total: 31 },
  { name: "AUG", revenue: 38, total: 45 },
  { name: "SEP", revenue: 28, total: 34 },
];

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <Topbar />

        {/* Overview Heading */}
        <div className="dashboard-heading">
          <h2>Overview</h2>
        </div>

        {/* Overview Cards */}
        <div className="overview-section">
          <div className="overview-card gradient-red">
            <div className="card-header">
              <div className="icon-circle red">
                <span className="star-icon">✡</span>
              </div>
              <div className="card-data">
                <h3>120</h3>
                <span className="growth">▲ +22 users</span>
              </div>
            </div>
            <div className="card-footer red">
              Total Astrologers <span className="arrow">›</span>
            </div>
          </div>

          <div className="overview-card gradient-blue">
            <div className="card-header">
              <div className="icon-circle blue">
                <span className="star-icon">✡</span>
              </div>
              <div className="card-data">
                <h3>580</h3>
                <span className="growth">▲ +22 users</span>
              </div>
            </div>
            <div className="card-footer blue">
              Total Students <span className="arrow">›</span>
            </div>
          </div>

          <div className="overview-card gradient-yellow">
            <div className="card-header">
              <div className="icon-circle yellow">
                <span className="star-icon">✡</span>
              </div>
              <div className="card-data">
                <h3>340</h3>
                <span className="growth">▲ +22 users</span>
              </div>
            </div>
            <div className="card-footer yellow">
              Total Customers <span className="arrow">›</span>
            </div>
          </div>
        </div>

        {/* Titles Row */}
        <div className="section-title-row">
          <h3 className="section-title">Product Sales Summary:</h3>
          <h3 className="section-title">
            Total Revenue <span style={{ fontWeight: 400 }}>(in Lac):</span>
          </h3>
        </div>

        {/* Product Sales Summary + Chart */}
        <div className="dashboard-lower-section">
          {/* Left: Product Sales */}
          <div className="product-sales-summary">
            {[1, 2, 3, 4].map((_, idx) => (
              <div key={idx} className="sales-card">
                <img
                  src="/images/gemstone.png"
                  alt="Gemstone"
                  className="sales-image"
                />
                <div className="sales-info">
                  <p className="sales-title">Gemstones</p>
                  <p className="sales-amount">
                    ₹45,000 <span className="sales-label">Sales</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Interactive Revenue Chart */}
          <div className="revenue-chart">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  contentStyle={{ borderRadius: '8px' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Bar dataKey="total" fill="#93c5fd" radius={[4, 4, 0, 0]} />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

       {/* Events & Enquiries Side-by-Side */}
       <div className="section-header-row">
  <div className="section-title">
    <h4>📅 Upcoming Events</h4>
  </div>
  <div className="section-title">
    <h4>🔔 New Enquiries</h4>
  </div>
</div>
<div className="event-enquiry-wrapper">
  {/* Left: Events */}
  <div className="upcoming-events">
   
    <div className="event-img-wrapper">
      <img src="/images/event-sample.png" alt="Event" className="event-img-full" />
      <div className="carousel-dots">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>
    </div>
  </div>

   {/* Right: Enquiries */}
  <div className="enquiries-section">
  <div className="enquiry-card">
    <div className="enquiry-header">
      <img src="/images/user-avatar.png" alt="User" className="enquiry-avatar" />
      <div>
        <p className="enquiry-name">Aarti Nair</p>
        <p className="enquiry-time">12 mins ago</p>
      </div>
    </div>
        <p className="enquiry-title">Course Access Issue</p>

    <p className="enquiry-message">“I'm unable to open the 3rd video of the Numerology course…”</p>
    <button className="quick-reply">Quick Reply</button>
  </div>

  {/* DUPLICATE */}
  <div className="enquiry-card">
    <div className="enquiry-header">
      <img src="/images/user-avatar.png" alt="User" className="enquiry-avatar" />
      <div>
        <p className="enquiry-name">Aarti Nair</p>
        <p className="enquiry-time">13 mins ago</p>
      </div>
    </div>
        <p className="enquiry-title">Course Access Issue</p>

    <p className="enquiry-message">“Could you please guide me to book a live session…”</p>
    <button className="quick-reply">Quick Reply</button>
  </div>
</div>

</div>



      </div>
    </div>
  );
};

export default Dashboard;
