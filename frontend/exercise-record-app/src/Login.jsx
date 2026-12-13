import { useState } from "react";

function Login({ onLogin, onRegisterClick }) {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    // APIとの連携は次のステップで追加
    if (!userId.trim() || !password) {
      return;
    }

    onLogin?.(userId, password);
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
          onChange={(e) => setUserId(e.target.value)}
          autoComplete="username"
          required
        />

        <label htmlFor="loginPassword">パスワード</label>
        <input
          id="loginPassword"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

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
