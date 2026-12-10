import { useState, useEffect } from "react";

const SAVED_CREDENTIALS_KEY = "mizan_saved_credentials";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SAVED_CREDENTIALS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.name) setName(parsed.name);
        if (parsed.email) setEmail(parsed.email);
        if (parsed.password) setPassword(parsed.password);
        setRememberMe(true);
      }
    } catch {
      localStorage.removeItem(SAVED_CREDENTIALS_KEY);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("يرجى إدخال البريد الإلكتروني وكلمة المرور");
      return;
    }
    if (password.length < 4) {
      setError("كلمة المرور يجب أن تكون 4 أحرف على الأقل");
      return;
    }

    try {
      if (rememberMe) {
        localStorage.setItem(
          SAVED_CREDENTIALS_KEY,
          JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            password,
          })
        );
      } else {
        localStorage.removeItem(SAVED_CREDENTIALS_KEY);
      }
    } catch {
      // تجاهل أخطاء التخزين في حال كان المتصفح مقيداً
    }

    setError("");
    onLogin({
      name: name.trim() || email.split("@")[0],
      email: email.trim(),
    });
  };

  return (
    <>
      <style>{`
        @keyframes logoPop {
          0% { opacity: 0; transform: translateY(-14px) scale(0.85); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .mizan-login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: #0b111e;
          color: #f1f5f9;
          direction: rtl;
          font-family: inherit;
        }
        .mizan-login-card {
          width: 100%;
          max-width: 400px;
          background: #131c31;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 32px 26px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
        }
        .mizan-login-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 8px;
          margin-bottom: 6px;
        }
        .mizan-login-logo {
          width: 60px;
          height: 60px;
          border-radius: 14px;
          object-fit: cover;
          animation: logoPop 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .mizan-login-header h1 {
          margin: 4px 0 0;
          font-size: 1.7rem;
          font-weight: 700;
          color: #ffffff;
        }
        .mizan-login-header p {
          margin: 0;
          font-size: 0.9rem;
          color: #94a3b8;
        }
        .mizan-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 0.9rem;
          color: #cbd5e1;
        }
        .mizan-field input {
          width: 100%;
          box-sizing: border-box;
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #0b111e;
          color: #ffffff;
          font-size: 16px;
          outline: none;
          transition: border-color 0.2s;
        }
        .mizan-field input:focus {
          border-color: #16a085;
        }
        .mizan-remember-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.88rem;
          color: #cbd5e1;
          cursor: pointer;
          user-select: none;
        }
        .mizan-remember-row input {
          width: 16px;
          height: 16px;
          accent-color: #16a085;
          cursor: pointer;
        }
        .mizan-submit-btn {
          margin-top: 4px;
          width: 100%;
          min-height: 44px;
          padding: 13px;
          border: none;
          border-radius: 10px;
          background: #16a085;
          color: #ffffff;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
        }
        .mizan-submit-btn:hover {
          background: #138d75;
        }
        .mizan-submit-btn:active {
          transform: scale(0.99);
        }
        .mizan-error {
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
          padding: 10px 12px;
          border-radius: 10px;
          font-size: 0.85rem;
          text-align: center;
        }
      `}</style>

      <div className="mizan-login-page">
        <form className="mizan-login-card" onSubmit={handleSubmit}>
          <div className="mizan-login-header">
            <img
              src="/icon-192.png"
              alt="ميزان"
              className="mizan-login-logo"
            />
            <h1>ميزان</h1>
            <p>سجّل دخولك لمتابعة مصاريفك وميزانيتك</p>
          </div>

          {error && <div className="mizan-error">{error}</div>}

          <label className="mizan-field">
            <span>الاسم (اختياري)</span>
            <input
              type="text"
              placeholder="مثال: سجاد"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="mizan-field">
            <span>البريد الإلكتروني</span>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="mizan-field">
            <span>كلمة المرور</span>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <label className="mizan-remember-row">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>حفظ بياناتي تلقائياً على هذا الجهاز</span>
          </label>

          <button type="submit" className="mizan-submit-btn">
            تسجيل الدخول
          </button>
        </form>
      </div>
    </>
  );
}