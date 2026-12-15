import { useEffect, useState } from "react";
import "./App.css";
import RecordCreate from "./RecordCreate";
import RecordEdit from "./RecordEdit";
import Login from "./Login";
import Register from "./Register";
import gymRunningPeople from "./assets/gym_running_people.png";
import gymAerobikePeople from "./assets/gym_aerobike_people.png";

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [records, setRecords] = useState([]);
  const [refreshCount, setRefreshCount] = useState(0);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [selectedDayRecords, setSelectedDayRecords] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [error, setError] = useState("");
  const [loginError, setLoginError] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showRegister, setShowRegister] = useState(false);
  const today = new Date();

  // ログイン状態を確認する
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/auth/me", {
          credentials: "include",
          redirect: "manual",
        });

        const contentType = response.headers.get("content-type") || "";

        if (!response.ok || !contentType.includes("application/json")) {
          setCurrentUser(null);
          return;
        }

        const user = await response.json();

        if (!user.userId) {
          setCurrentUser(null);
          return;
        }

        setCurrentUser(user);
      } catch (error) {
        console.error("ログイン状態の確認に失敗しました", error);
        setCurrentUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    // ログインしていない場合は運動記録を取得しない
    if (!currentUser) {
      return;
    }

    const fetchRecords = async () => {
      try {
        const response = await fetch("/api/exercise-records", {
          credentials: "include",
          redirect: "manual",
        });

        if (!response.ok) {
          throw new Error("運動記録の取得に失敗しました");
        }

        const contentType = response.headers.get("content-type") || "";

        if (!contentType.includes("application/json")) {
          throw new Error("運動記録のデータ形式が正しくありません");
        }

        const data = await response.json();

        setRecords(data);
        setError("");
      } catch (err) {
        setError(err.message);
      }
    };

    fetchRecords();
  }, [refreshCount, currentUser]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // 表示中の月の運動記録を取得
  const monthlyRecords = records.filter((record) => {
    const recordDate = new Date(record.exerciseDate + "T00:00:00");

    return recordDate.getFullYear() === year && recordDate.getMonth() === month;
  });

  // 合計距離
  const totalDistance = monthlyRecords.reduce(
    (sum, record) => sum + Number(record.distance),
    0,
  );

  // 合計運動時間
  const totalDuration = monthlyRecords.reduce(
    (sum, record) => sum + Number(record.duration),
    0,
  );

  // 合計消費カロリー
  const totalCalories = monthlyRecords.reduce(
    (sum, record) => sum + Number(record.caloriesBurned),
    0,
  );

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

  const totalCells = Math.ceil((firstDay + lastDate) / 7) * 7;

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: lastDate }, (_, i) => i + 1),
    ...Array(totalCells - firstDay - lastDate).fill(null),
  ];

  const changeMonth = (amount) => {
    setCurrentDate(new Date(year, month + amount, 1));
  };

  const handleDateClick = (day) => {
    const clickedDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    const dayRecords = records.filter(
      (item) => item.exerciseDate === clickedDate,
    );

    if (dayRecords.length > 0) {
      setSelectedDayRecords(dayRecords);
    } else {
      setSelectedDate(clickedDate);
    }
  };

  const handleCreateClick = () => {
    const today = new Date();

    const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    setSelectedDate(todayString);
  };

  // 新規ユーザー登録処理
  const handleRegister = async (userId, userName, password) => {
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          userName,
          password,
        }),
      });

      if (!response.ok) {
        if (response.status === 409) {
          throw new Error("このユーザーIDはすでに使用されています");
        }

        if (response.status === 400) {
          throw new Error("入力内容を確認してください");
        }

        throw new Error("ユーザー登録に失敗しました");
      }

      alert("ユーザー登録が完了しました");

      // 登録成功後、ログイン画面へ戻る
      setShowRegister(false);
    } catch (error) {
      setRegisterError(error.message);
    }
  };

  // ログイン処理
  const handleLogin = async (userId, password) => {
    try {
      // CSRFトークンを取得
      const csrfResponse = await fetch("/api/auth/csrf", {
        credentials: "include",
      });

      if (!csrfResponse.ok) {
        throw new Error("認証の準備に失敗しました");
      }

      const csrf = await csrfResponse.json();

      // Spring Securityにログイン情報を送信
      await fetch("/login", {
        method: "POST",
        credentials: "include",
        redirect: "manual",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          [csrf.headerName]: csrf.token,
        },
        body: new URLSearchParams({
          username: userId,
          password: password,
        }),
      });

      const userResponse = await fetch("/api/auth/me", {
        credentials: "include",
        redirect: "manual",
      });

      const contentType = userResponse.headers.get("content-type") || "";

      if (!userResponse.ok || !contentType.includes("application/json")) {
        throw new Error("ログイン状態を確認できませんでした");
      }

      const user = await userResponse.json();

      if (!user.userId) {
        throw new Error("ユーザー情報を取得できませんでした");
      }

      setCurrentUser(user);
      setError("");
      setLoginError("");
    } catch (error) {
      setLoginError(
        error.message === "ログイン状態を確認できませんでした" ||
          error.message === "ユーザー情報を取得できませんでした"
          ? "ユーザーIDまたはパスワードが正しくありません"
          : error.message,
      );
    }
  };

  const handleLogout = async () => {
    try {
      // CSRFトークンを取得
      const csrfResponse = await fetch("/api/auth/csrf", {
        credentials: "include",
      });

      if (!csrfResponse.ok) {
        throw new Error("ログアウトの準備に失敗しました");
      }

      const csrf = await csrfResponse.json();

      // Spring Securityにログアウトを送信
      await fetch("/logout", {
        method: "POST",
        credentials: "include",
        redirect: "manual",
        headers: {
          [csrf.headerName]: csrf.token,
        },
      });

      // ログアウト後の認証状態を確認
      const userResponse = await fetch("/api/auth/me", {
        credentials: "include",
        redirect: "manual",
      });

      if (userResponse.ok) {
        throw new Error("ログアウトを確認できませんでした");
      }

      setCurrentUser(null);
      setRecords([]);
      setSelectedRecord(null);
      setSelectedDayRecords([]);
      setSelectedDate(null);
      setIsEditing(false);
      setError("");
    } catch (error) {
      alert(error.message);
    }
  };

  // ログイン状態を確認している間
  if (authLoading) {
    return (
      <div className="app">
        <p>ログイン状態を確認しています...</p>
      </div>
    );
  }

  // ログインしていない場合
  if (!currentUser) {
    if (showRegister) {
      return (
        <Register
          onRegister={handleRegister}
          registerError={registerError}
          onClearRegisterError={() => setRegisterError("")}
          onBackToLogin={() => {
            setRegisterError("");
            setShowRegister(false);
          }}
        />
      );
    }

    return (
      <Login
        onLogin={handleLogin}
        loginError={loginError}
        onClearLoginError={() => setLoginError("")}
        onRegisterClick={() => {
          setLoginError("");
          setShowRegister(true);
        }}
      />
    );
  }

  if (isEditing && selectedRecord) {
    return (
      <RecordEdit
        record={selectedRecord}
        onBack={() => {
          setIsEditing(false);
          setSelectedRecord(null);
        }}
        onUpdated={async (updatedRecord) => {
          try {
            const response = await fetch("/api/exercise-records");

            if (!response.ok) {
              throw new Error("運動記録の再取得に失敗しました");
            }

            const latestRecords = await response.json();

            setRecords(latestRecords);

            const savedRecord = latestRecords.find(
              (item) =>
                String(item.recordId) === String(updatedRecord.recordId),
            );

            if (!savedRecord) {
              setSelectedDayRecords([]);
              setSelectedRecord(null);
              setIsEditing(false);
              setError("更新した記録を取得できませんでした");
              return;
            }

            const updatedDate = savedRecord.exerciseDate;

            const dayRecords = latestRecords.filter(
              (item) => item.exerciseDate === updatedDate,
            );

            setSelectedDayRecords(dayRecords);
            setSelectedRecord(null);
            setIsEditing(false);
          } catch (error) {
            alert(error.message);
          }
        }}
        onDeleted={async () => {
          const deletedDate = selectedRecord.exerciseDate;

          setSelectedRecord(null);
          setIsEditing(false);
          setSelectedDayRecords([]);

          try {
            const response = await fetch("/api/exercise-records");

            if (!response.ok) {
              throw new Error("運動記録の再取得に失敗しました");
            }

            const latestRecords = await response.json();

            setRecords(latestRecords);
            setError("");

            const dayRecords = latestRecords.filter(
              (item) => item.exerciseDate === deletedDate,
            );

            setSelectedDayRecords(dayRecords);
          } catch {
            setError(
              "削除は完了しましたが、最新の運動記録を取得できませんでした",
            );
          }
        }}
      />
    );
  }

  if (selectedDayRecords.length > 0 && !selectedRecord) {
    return (
      <div className="app">
        <h1>運動記録詳細</h1>

        <div className="day-record-list">
          {selectedDayRecords.map((record) => (
            <div className="day-record-card" key={record.recordId}>
              <div className="record-detail-layout">
                <div className="record-detail">
                  <p>運動日：{record.exerciseDate}</p>
                  <p>運動種別：{record.exerciseType?.typeName}</p>
                  <p>距離：{Number(record.distance).toFixed(1)} km</p>
                  <p>運動時間：{record.duration} 分</p>
                  <p>消費カロリー：{record.caloriesBurned} kcal</p>
                </div>

                <div className="record-detail-illustration">
                  <img
                    src={
                      record.exerciseType?.typeId === 2
                        ? gymAerobikePeople
                        : gymRunningPeople
                    }
                    alt="運動のイラスト"
                  />
                </div>
              </div>

              <div className="form-buttons">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRecord(record);
                    setIsEditing(true);
                  }}
                >
                  編集
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="form-buttons">
          <button type="button" onClick={() => setSelectedDayRecords([])}>
            トップページへ戻る
          </button>
        </div>
      </div>
    );
  }

  if (selectedDate) {
    return (
      <RecordCreate
        initialDate={selectedDate}
        onBack={() => setSelectedDate(null)}
        onCreated={() => {
          setSelectedDate(null);
          setRefreshCount((count) => count + 1);
        }}
      />
    );
  }

  return (
    <div className="app">
      <h1>運動記録アプリ</h1>

      <p className="app-description">
        ランニングとサイクリングの記録を管理します。
      </p>
      {error && <p className="error-message">{error}</p>}

      <div className="main-content">
        <div className="calendar-section">
          <div className="calendar-header">
            <button type="button" onClick={() => changeMonth(-1)}>
              ＜
            </button>

            <h2>
              {year}年{month + 1}月
            </h2>

            <button type="button" onClick={() => changeMonth(1)}>
              ＞
            </button>
          </div>

          <div className="calendar">
            {weekdays.map((day) => (
              <div className="weekday" key={day}>
                {day}
              </div>
            ))}

            {calendarDays.map((day, index) => {
              const isToday =
                day !== null &&
                year === today.getFullYear() &&
                month === today.getMonth() &&
                day === today.getDate();

              const dateString =
                day === null
                  ? ""
                  : `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

              const hasRecord = records.some(
                (record) => record.exerciseDate === dateString,
              );

              return day === null ? (
                <div className="calendar-day empty" key={index}></div>
              ) : (
                <button
                  type="button"
                  className={`calendar-day ${isToday ? "today" : ""}`}
                  key={index}
                  onClick={() => handleDateClick(day)}
                >
                  <span>{day}</span>

                  {hasRecord && <span className="record-mark">●</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="monthly-summary">
          <p className="summary-user-name">{currentUser?.userName}さん</p>
          <h3>
            {year}年{month + 1}月の運動量
          </h3>

          <div className="summary-card">
            <p>合計距離</p>
            <strong>{totalDistance.toFixed(1)} km</strong>
          </div>

          <div className="summary-card">
            <p>合計運動時間</p>
            <strong>{totalDuration} 分</strong>
          </div>

          <div className="summary-card">
            <p>合計消費カロリー</p>
            <strong>{totalCalories} kcal</strong>
          </div>

          <div className="summary-illustration">
            <img src={gymRunningPeople} alt="ランニングのイラスト" />

            <img src={gymAerobikePeople} alt="エアロバイクのイラスト" />
          </div>
        </div>
      </div>

      <div className="bottom-action-area">
        <div className="create-button-area">
          <button
            type="button"
            className="create-button"
            onClick={handleCreateClick}
          >
            ＋ 記録登録
          </button>
        </div>

        <div className="logout-area">
          <button type="button" onClick={handleLogout}>
            ログアウト
          </button>
        </div>
      </div>
    </div>
  );
}


export default App;