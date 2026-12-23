import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      {/* Navbar */}
      <nav className="navbar">
        <Link to="/" className="logo">
          <span className="logo-mark">P</span>
          <div>
            <h2>
              PFMS<span>.</span>
            </h2>
            <small>MANAGE · PLAN · GROW</small>
          </div>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <Link to="/login">Login</Link>
        </div>

        <Link to="/register" className="nav-button">
          Get Started <span>↗</span>
        </Link>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">PERSONAL FINANCE MANAGEMENT</span>

          <h1>
            Take control of
            <span> your money.</span>
            Build your future.
          </h1>

          <p>
            Your finances deserve more than guesswork. Track income, manage
            expenses, monitor bills and turn your financial goals into reality.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started <span>→</span>
            </Link>

            <Link to="/login" className="secondary-btn">
              Login to Account
            </Link>
          </div>

          <div className="hero-note">
            <span>✦</span> One place for all your financial needs.
          </div>
        </div>

        {/* Finance Preview */}
        <div className="hero-visual">
          <div className="visual-label">YOUR MONEY AT A GLANCE</div>

          <div className="finance-card">
            <div className="finance-card-top">
              <span>Total Balance</span>
              <span className="card-tag">OVERVIEW</span>
            </div>

            <h2>₹48,750.00</h2>
            <p className="balance-caption">Across your accounts</p>

            <div className="balance-divider"></div>

            <div className="finance-details">
              <div>
                <span className="detail-icon income-icon">↗</span>
                <small>Total Income</small>
                <h3>₹72,500</h3>
              </div>

              <div>
                <span className="detail-icon expense-icon">↘</span>
                <small>Total Expenses</small>
                <h3>₹23,750</h3>
              </div>
            </div>

            <div className="visual-chart">
              <div className="chart-heading">
                <span>Financial Activity</span>
                <span>12 Months</span>
              </div>

              <div className="chart-bars">
                {[35, 55, 43, 70, 52, 82, 62, 90, 68, 100, 78, 92].map(
                  (height, index) => (
                    <div
                      className="chart-bar"
                      key={index}
                      style={{ height: `${height}%` }}
                    ></div>
                  ),
                )}
              </div>
            </div>

            <div className="card-bottom">
              <span>✦ Smart financial tracking</span>
              <span>PFMS</span>
            </div>
          </div>

          <div className="floating-note">
            <span>✦</span>
            Plan better. Save smarter.
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-section">
        <div>
          <h2>
            05<span>+</span>
          </h2>
          <p>Finance Management Modules</p>
        </div>
        <div>
          <h2>12</h2>
          <p>Months Expense Analysis</p>
        </div>
        <div>
          <h2>
            100<span>%</span>
          </h2>
          <p>Personal Finance Overview</p>
        </div>
        <div>
          <h2>01</h2>
          <p>Unified Finance Dashboard</p>
        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">
        <div className="section-heading">
          <span className="eyebrow">WHAT YOU CAN DO</span>
          <h2>Everything your money needs.</h2>
          <p>
            Simple tools to help you understand, organize and manage your
            financial life.
          </p>
        </div>

        <div className="feature-container">
          <div className="feature-card">
            <span className="feature-number">01</span>
            <div className="feature-icon">▣</div>
            <h3>Account Management</h3>
            <p>Manage your bank accounts and monitor balances in one place.</p>
            <span className="feature-arrow">↗</span>
          </div>

          <div className="feature-card">
            <span className="feature-number">02</span>
            <div className="feature-icon">⇄</div>
            <h3>Transactions</h3>
            <p>Record income and expenses with complete transaction history.</p>
            <span className="feature-arrow">↗</span>
          </div>

          <div className="feature-card">
            <span className="feature-number">03</span>
            <div className="feature-icon">▤</div>
            <h3>Bill Management</h3>
            <p>Keep track of upcoming payments, due dates and paid bills.</p>
            <span className="feature-arrow">↗</span>
          </div>

          <div className="feature-card">
            <span className="feature-number">04</span>
            <div className="feature-icon">⌁</div>
            <h3>Expense Analytics</h3>
            <p>
              Understand spending patterns through charts and monthly
              comparisons.
            </p>
            <span className="feature-arrow">↗</span>
          </div>

          <div className="feature-card">
            <span className="feature-number">05</span>
            <div className="feature-icon">◎</div>
            <h3>Financial Goals</h3>
            <p>Set savings targets and monitor your progress over time.</p>
            <span className="feature-arrow">↗</span>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <div className="about-visual">
          <span className="about-symbol">PFMS</span>
          <div className="about-circle">
            <span>₹</span>
          </div>
          <p>YOUR MONEY. YOUR CONTROL.</p>
        </div>

        <div className="about-content">
          <span className="eyebrow">ABOUT PFMS</span>
          <h2>
            Financial clarity
            <span> starts here.</span>
          </h2>

          <p>
            Personal Finance Management System is designed to make managing
            money easier. From tracking daily transactions to monitoring savings
            goals, PFMS brings your financial information together in one
            organized workspace.
          </p>

          <div className="benefits">
            <span>✓ Easy Finance Tracking</span>
            <span>✓ Organized Financial Records</span>
            <span>✓ Clear Spending Insights</span>
          </div>

          <Link to="/register" className="about-btn">
            Start Managing Your Money →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="get-started">
        <span className="eyebrow">YOUR NEXT STEP STARTS HERE</span>
        <h2>
          Make every rupee
          <span> count.</span>
        </h2>
        <p>Take the first step towards smarter financial management.</p>

        <Link to="/register" className="primary-btn">
          Create Your Account →
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-logo">
            <h2>
              PFMS<span>.</span>
            </h2>
            <p>Manage · Plan · Grow</p>
          </div>

          <div className="footer-links">
            <Link to="/">Home</Link>
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Personal Finance Management System.</p>
          <p>Built for smarter financial management.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
