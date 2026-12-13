import { useState } from "react";

function Register({onRegister,onBackToLogin,registerError,onClearRegisterError,}) {
  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [userIdError, setUserIdError] = useState("");
  const [userNameError, setUserNameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    let hasError = false;

    // ユーザーID
    if (!userId.trim()) {
      setUserIdError("ユーザーIDを入力してください");
      hasError = true;
    } else {
      setUserIdError("");
    }

    // ユーザー名
    if (!userName.trim()) {
      setUserNameError("ユーザー名を入力してください");
      hasError = true;
    } else {
      setUserNameError("");
    }

    // パスワード
    if (!password) {
      setPasswordError("パスワードを入力してください");
      hasError = true;
    } else {
      setPasswordError("");
    }

    // 確認用パスワード
    if (!confirmPassword) {
      setConfirmPasswordError("確認用パスワードを入力してください");
      hasError = true;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError("パスワードが一致しません");
      hasError = true;
    } else {
      setConfirmPasswordError("");
    }

    if (hasError) {
      return;
    }

    onRegister?.(userId.trim(), userName.trim(), password);
  };

  return (
    <div className="app">
      <h1>運動記録アプリ</h1>

      <p className="login-description">毎日の運動を、楽しく記録しよう。</p>

      <h2 className="login-title">新規ユーザー登録</h2>

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="registerUserId">ユーザーID</label>
        <input
          id="registerUserId"
          type="text"
          value={userId}
          onChange={(e) => {
            setUserId(e.target.value);
            setUserIdError("");
            onClearRegisterError?.();
          }}
          autoComplete="username"
          required
        />

        {userIdError && (
          <p className="input-error" role="alert">
            {userIdError}
          </p>
        )}

        {registerError && (
          <p className="input-error" role="alert">
            {registerError}
          </p>
        )}

        <label htmlFor="registerUserName">ユーザー名</label>
        <input
          id="registerUserName"
          type="text"
          value={userName}
          onChange={(e) => {
            setUserName(e.target.value);
            setUserNameError("");
          }}
          required
        />

        {userNameError && (
          <p className="input-error" role="alert">
            {userNameError}
          </p>
        )}

        <label htmlFor="registerPassword">パスワード</label>

        <div className="password-input-wrapper">
          <input
            id="registerPassword"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError("");
              setConfirmPasswordError("");
            }}
            autoComplete="new-password"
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
            {passwordError}
          </p>
        )}

        <label htmlFor="registerConfirmPassword">パスワード（確認用）</label>

        <div className="password-input-wrapper">
          <input
            id="registerConfirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setConfirmPasswordError("");
            }}
            autoComplete="new-password"
            spellCheck={false}
            required
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            aria-pressed={showConfirmPassword}
          >
            {showConfirmPassword ? "非表示" : "表示"}
          </button>
        </div>

        {confirmPasswordError && (
          <p className="input-error" role="alert">
            {confirmPasswordError}
          </p>
        )}

        <div className="form-buttons">
          <button type="submit">登録</button>

          <button type="button" onClick={onBackToLogin}>
            ログイン画面へ戻る
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;
