import { useState } from "react";

function Login({ onLogin, onRegisterClick, loginError, onClearLoginError }) {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [userIdError, setUserIdError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    let hasError = false;

    if (!userId.trim()) {
      setUserIdError("ユーザーIDを入力してください");
      hasError = true;
    } else {
      setUserIdError("");
    }

    if (!password) {
      setPasswordError("パスワードを入力してください");
      hasError = true;
    } else {
      setPasswordError("");
    }

    if (hasError) {
      return;
    }

    onLogin?.(userId.trim(), password);
  };

  return (
    <div className="app">
      <h1>運動記録アプリ</h1>

      <p className="login-description">毎日の運動を、楽しく記録しよう。</p>

      <h2 className="login-title">ログイン</h2>

      <form className="login-form" onSubmit={handleSubmit}>
        <label htmlFor="loginUserId">ユーザーID</label>
        <input
          id="loginUserId"
          type="text"
          value={userId}
          onChange={(e) => {
            setUserId(e.target.value);
            setUserIdError("");
            onClearLoginError?.();
          }}
          autoComplete="username"
          required
        />

        {userIdError && (
          <p className="input-error" role="alert">
            {userIdError}
          </p>
        )}

        <label htmlFor="loginPassword">パスワード</label>

        <div className="password-input-wrapper">
          <input
            id="loginPassword"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError("");
              onClearLoginError?.();
            }}
            autoComplete="current-password"
            spellCheck={false}
            required
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-pressed={showPassword}
          >
            {showPassword ? "非表示" : "表示"}
          </button>
        </div>

        {passwordError && (
          <p className="input-error" role="alert">
            {passwordError}{" "}
          </p>
        )}

        {loginError && (
          <p className="input-error" role="alert">
            {loginError}
          </p>
        )}

        <div className="form-buttons">
          <button type="submit">ログイン</button>

          <button type="button" onClick={onRegisterClick}>
            新規ユーザー登録
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;
