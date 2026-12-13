import { useState } from "react";

function Register({ onRegister, onBackToLogin }) {
  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!userId.trim() || !userName.trim() || !password) {
      setError("すべての項目を入力してください。");
      return;
    }

    if (password !== confirmPassword) {
      setError("パスワードが一致しません。");
      return;
    }

    onRegister?.(userId.trim(), userName.trim(), password);
  };

  return (
    <div className="app">
      <h1>運動記録アプリ</h1>

      <p className="login-description">毎日の運動を、楽しく記録しよう。</p>

      <h2 className="login-title">新規ユーザー登録</h2>

      <form className="login-form" onSubmit={handleSubmit}>
        <label htmlFor="registerUserId">ユーザーID</label>
        <input
          id="registerUserId"
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          autoComplete="username"
          required
        />

        <label htmlFor="registerUserName">ユーザー名</label>
        <input
          id="registerUserName"
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />

        <label htmlFor="registerPassword">パスワード</label>
        <input
          id="registerPassword"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          required
        />

        <label htmlFor="registerConfirmPassword">パスワード（確認用）</label>
        <input
          id="registerConfirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          autoComplete="new-password"
          required
        />

        {error && <p role="alert">{error}</p>}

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
