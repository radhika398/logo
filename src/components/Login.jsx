import "./Login.css";

const Login = () => {
  return (
    <div className="page">
      <div className="login-card">
        <h2>Log in</h2>

        <p className="subtitle">
          New to Design Space? <span>Sign up for free</span>
        </p>

        <div className="field">
          <label>Email address</label>
          <input type="email" />
        </div>

        <div className="field">
          <label>Password</label>
          <input type="password" />
        </div>

        <a className="forgot">Forgot password?</a>

        <button className="login-btn">Log in</button>

       
        <div className="social">
          <button className="social-btn">
            <img src="/icons/facebook.svg" alt="facebook" />
          </button>
          <button className="social-btn">
            <div className="apple-wrapper">
            <img src="/icons/apple.svg" alt="apple" />
            </div>
          </button>
          <button className="social-btn">
            <img src="/icons/google.svg" alt="google" />
          </button>
          <button className="social-btn">
            <img src="/icons/twitter.svg" alt="twitter" />
          </button>
        </div>

        <button className="sso-btn">
          🔒 Log in with SSO
        </button>
      </div>
    </div>
  );
};

export default Login;
