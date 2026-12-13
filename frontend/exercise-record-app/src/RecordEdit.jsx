import { useRef, useState } from "react";
import gymRunningPeople from "./assets/gym_running_people.png";
import gymAerobikePeople from "./assets/gym_aerobike_people.png";

function RecordEdit({ record, onBack, onUpdated, onDeleted }) {
  const [exerciseDate, setExerciseDate] = useState(record.exerciseDate);
  const [typeId, setTypeId] = useState(String(record.exerciseType.typeId));
  const selectedIllustration =
    typeId === "1"
      ? gymRunningPeople
      : typeId === "2"
        ? gymAerobikePeople
        : null;
  const [distance, setDistance] = useState(Number(record.distance).toFixed(1));
  const [duration, setDuration] = useState(String(record.duration));
  const [caloriesBurned, setCaloriesBurned] = useState(
    String(record.caloriesBurned),
  );
  const [typeError, setTypeError] = useState("");
  const [distanceError, setDistanceError] = useState("");
  const [durationError, setDurationError] = useState("");
  const [caloriesError, setCaloriesError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const processingRef = useRef(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (processingRef.current) {
      return;
    }

    let hasError = false;

    // 運動種別
    if (typeId === "") {
      setTypeError("運動種別を選択してください");
      hasError = true;
    } else {
      setTypeError("");
    }

    // 距離
    const distanceValue = Number(distance);

    if (
      distance.trim() === "" ||
      !Number.isFinite(distanceValue) ||
      distanceValue <= 0
    ) {
      setDistanceError("距離は0より大きい数値を入力してください");
      hasError = true;
    } else if (!/^\d+(\.\d{1})?$/.test(distance)) {
      setDistanceError("距離は小数点以下1桁まで入力してください");
      hasError = true;
    } else {
      setDistanceError("");
    }

    // 運動時間
    const durationValue = Number(duration);

    if (
      duration.trim() === "" ||
      !Number.isFinite(durationValue) ||
      !Number.isInteger(durationValue) ||
      durationValue <= 0
    ) {
      setDurationError("運動時間は1分以上の整数を入力してください");
      hasError = true;
    } else {
      setDurationError("");
    }

    // 消費カロリー
    const caloriesValue = Number(caloriesBurned);

    if (
      caloriesBurned.trim() === "" ||
      !Number.isFinite(caloriesValue) ||
      !Number.isInteger(caloriesValue) ||
      caloriesValue <= 0
    ) {
      setCaloriesError("消費カロリーは1kcal以上の整数を入力してください");
      hasError = true;
    } else {
      setCaloriesError("");
    }

    // エラーがある場合は更新しない
    if (hasError) {
      return;
    }

    processingRef.current = true;
    setIsProcessing(true);

    const updatedRecord = {
      exerciseDate,
      exerciseType: {
        typeId: Number(typeId),
      },
      distance: Number(distance),
      duration: Number(duration),
      caloriesBurned: Number(caloriesBurned),
    };

    try {
      // CSRFトークンを取得
      const csrfResponse = await fetch("/api/auth/csrf", {
        credentials: "include",
      });

      if (!csrfResponse.ok) {
        throw new Error("認証の準備に失敗しました");
      }

      const csrf = await csrfResponse.json();

      // 運動記録を更新
      const response = await fetch(`/api/exercise-records/${record.recordId}`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          [csrf.headerName]: csrf.token,
        },
        body: JSON.stringify(updatedRecord),
      });

      if (!response.ok) {
        throw new Error("運動記録の更新に失敗しました");
      }

      const updatedData = await response.json();

      alert("運動記録を更新しました");
      onUpdated(updatedData);
    } catch (error) {
      alert(error.message);
    } finally {
      processingRef.current = false;
      setIsProcessing(false);
    }
  };

  const handleDelete = async () => {
    if (processingRef.current) {
      return;
    }

    const confirmed = window.confirm("この運動記録を削除しますか？");

    if (!confirmed) {
      return;
    }

    processingRef.current = true;
    setIsProcessing(true);

    try {
      // CSRFトークンを取得
      const csrfResponse = await fetch("/api/auth/csrf", {
        credentials: "include",
      });

      if (!csrfResponse.ok) {
        throw new Error("認証の準備に失敗しました");
      }

      const csrf = await csrfResponse.json();

      // 運動記録を削除
      const response = await fetch(`/api/exercise-records/${record.recordId}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          [csrf.headerName]: csrf.token,
        },
      });

      if (!response.ok) {
        throw new Error("運動記録の削除に失敗しました");
      }

      alert("運動記録を削除しました");
      onDeleted();
    } catch (error) {
      alert(error.message);
    } finally {
      processingRef.current = false;
      setIsProcessing(false);
    }
  };

  return (
    <div className="app">
      <h1>運動記録編集</h1>

      <div className="record-form-layout">
        <form className="record-form" onSubmit={handleSubmit}>
          <label htmlFor="editDate">運動日</label>
          <input
            id="editDate"
            type="date"
            value={exerciseDate}
            onChange={(e) => setExerciseDate(e.target.value)}
            required
          />

          <label htmlFor="editType">運動種別</label>
          <select
            id="editType"
            value={typeId}
            onChange={(e) => setTypeId(e.target.value)}
          >
            <option value="1">ランニング</option>
            <option value="2">サイクリング</option>
          </select>
          {typeError && <p className="input-error">{typeError}</p>}

          <label htmlFor="editDistance">距離（km）</label>
          <input
            id="editDistance"
            type="text"
            inputMode="decimal"
            value={distance}
            onChange={(e) => {
              setDistance(e.target.value);
              setDistanceError("");
            }}
            aria-invalid={Boolean(distanceError)}
            aria-describedby={distanceError ? "editDistanceError" : undefined}
          />

          {distanceError && (
            <p id="editDistanceError" className="input-error">
              {distanceError}
            </p>
          )}

          <label htmlFor="editDuration">運動時間（分）</label>
          <input
            id="editDuration"
            type="text"
            inputMode="numeric"
            value={duration}
            onChange={(e) => {
              setDuration(e.target.value);
              setDurationError("");
            }}
          />
          {durationError && <p className="input-error">{durationError}</p>}

          <label htmlFor="editCalories">消費カロリー（kcal）</label>
          <input
            id="editCalories"
            type="text"
            inputMode="numeric"
            value={caloriesBurned}
            onChange={(e) => {
              setCaloriesBurned(e.target.value);
              setCaloriesError("");
            }}
          />
          {caloriesError && <p className="input-error">{caloriesError}</p>}

          <div className="form-buttons">
            <button
              type="button"
              className="delete-button"
              onClick={handleDelete}
              disabled={isProcessing}
            >
              {isProcessing ? "処理中..." : "削除"}
            </button>

            <button type="submit" disabled={isProcessing}>
              {isProcessing ? "処理中..." : "更新"}
            </button>

            <button type="button" onClick={onBack} disabled={isProcessing}>
              戻る
            </button>
          </div>
        </form>

        <div className="record-form-illustration">
          {selectedIllustration && (
            <img
              src={selectedIllustration}
              alt={
                typeId === "1"
                  ? "ランニングのイラスト"
                  : "サイクリングのイラスト"
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default RecordEdit;
