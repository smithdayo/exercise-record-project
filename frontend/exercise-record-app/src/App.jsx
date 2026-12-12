import { useEffect, useState } from "react";
import "./App.css";
import RecordCreate from "./RecordCreate";
import RecordEdit from "./RecordEdit";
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
  const today = new Date();

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const response = await fetch("/api/exercise-records");

        if (!response.ok) {
          throw new Error("運動記録の取得に失敗しました");
        }

        const data = await response.json();
        setRecords(data);
        setError("");
      } catch (err) {
        setError(err.message);
      }
    };

    fetchRecords();
  }, [refreshCount]);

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
          } catch (error) {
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

      <div className="create-button-area">
        <button
          type="button"
          className="create-button"
          onClick={handleCreateClick}
        >
          ＋ 記録登録
        </button>
      </div>
    </div>
  );
}

export default App;