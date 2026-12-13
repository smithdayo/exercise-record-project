import { useRef, useState } from "react";
import gymRunningPeople from "./assets/gym_running_people.png";
import gymAerobikePeople from "./assets/gym_aerobike_people.png";

function RecordCreate({ initialDate, onBack, onCreated }) {
  const [exerciseDate, setExerciseDate] = useState(
    initialDate || new Date().toLocaleDateString("sv-SE"),
  );

  const [typeId, setTypeId] = useState("");
  const [typeError, setTypeError] = useState("");
  const selectedIllustration =
    typeId === "1"
      ? gymRunningPeople
      : typeId === "2"
        ? gymAerobikePeople
        : null;
  const [distance, setDistance] = useState("");
  const [duration, setDuration] = useState("");
  const [distanceError, setDistanceError] = useState("");
  const [caloriesBurned, setCaloriesBurned] = useState("");
  const [durationError, setDurationError] = useState("");
  const [caloriesError, setCaloriesError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

 const handleSubmit = async (event) => {
   event.preventDefault();

   if (submittingRef.current) {
     return;
   }

   let hasError = false;

   if (typeId === "") {
     setTypeError("運動種別を選択してください");
     hasError = true;
   } else {
     setTypeError("");
   }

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

   if (hasError) {
     return;
   }

   const newRecord = {
     exerciseDate: exerciseDate,
     exerciseType: {
       typeId: Number(typeId),
     },
     distance: Number(distance),
     duration: Number(duration),
     caloriesBurned: Number(caloriesBurned),
   };

   submittingRef.current = true;
   setIsSubmitting(true);

   try {
     // CSRFトークンを取得
     const csrfResponse = await fetch("/api/auth/csrf", {
       credentials: "include",
     });

     if (!csrfResponse.ok) {
       throw new Error("認証の準備に失敗しました");
     }

     const csrf = await csrfResponse.json();

     // 運動記録を登録
     const response = await fetch("/api/exercise-records", {
       method: "POST",
       credentials: "include",
       headers: {
         "Content-Type": "application/json",
         [csrf.headerName]: csrf.token,
       },
       body: JSON.stringify(newRecord),
     });

     if (!response.ok) {
       throw new Error("運動記録の登録に失敗しました");
     }

     alert("運動記録を登録しました");
     onCreated();
   } catch (error) {
     alert(error.message);
   } finally {
     submittingRef.current = false;
     setIsSubmitting(false);
   }
 };

  return (
    <div className="app">
      <h1>運動記録登録</h1>

      <div className="record-form-layout">
        <form className="record-form" onSubmit={handleSubmit}>
          <label htmlFor="exerciseDate">運動日</label>
          <input
            id="exerciseDate"
            type="date"
            value={exerciseDate}
            onChange={(e) => setExerciseDate(e.target.value)}
            required
          />

          <label htmlFor="exerciseType">運動種別</label>

          <select
            id="exerciseType"
            value={typeId}
            onChange={(e) => {
              setTypeId(e.target.value);
              setTypeError("");
            }}
          >
            <option value="">選択してください</option>
            <option value="1">ランニング</option>
            <option value="2">サイクリング</option>
          </select>

          {typeError && <p className="input-error">{typeError}</p>}

          <label htmlFor="distance">距離（km）</label>
          <input
            id="distance"
            type="text"
            inputMode="decimal"
            value={distance}
            onChange={(e) => {
              setDistance(e.target.value);
              setDistanceError("");
            }}
            aria-invalid={Boolean(distanceError)}
            aria-describedby={distanceError ? "distanceError" : undefined}
          />

          {distanceError && (
            <p id="distanceError" className="input-error">
              {distanceError}
            </p>
          )}

          <label htmlFor="duration">運動時間（分）</label>
          <input
            id="duration"
            type="text"
            inputMode="numeric"
            value={duration}
            onChange={(e) => {
              setDuration(e.target.value);
              setDurationError("");
            }}
          />

          {durationError && <p className="input-error">{durationError}</p>}

          <label htmlFor="caloriesBurned">消費カロリー（kcal）</label>
          <input
            id="caloriesBurned"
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
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "登録中..." : "登録"}
            </button>

            <button type="button" onClick={onBack}>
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

export default RecordCreate;
