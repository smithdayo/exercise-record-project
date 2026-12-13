package com.example.exerciserecordapi.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import java.time.LocalDate;
import jakarta.validation.constraints.Min;

@Entity
@Table(name = "exercise_records")

public class ExerciseRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long recordId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private AppUser appUser;

    @NotNull(message = "運動種別を選択してください")
    @ManyToOne
    @JoinColumn(name = "type_id")
    private ExerciseType exerciseType;

    @NotNull(message = "運動日を入力してください")
    private LocalDate exerciseDate;


    @NotNull(message = "距離を入力してください")
    @DecimalMin(value = "0.0", inclusive = false,
            message = "距離は0より大きい数値を入力してください")
    private Double distance;

    @NotNull(message = "運動時間を入力してください")
    @Min(value = 1, message = "運動時間は1分以上にしてください")
    private Integer duration;


    @NotNull(message = "消費カロリーを入力してください")
    @Min(value = 1, message = "消費カロリーは1kcal以上にしてください")
    private Integer caloriesBurned;


    public Long getRecordId() {
        return recordId;
    }

    public void setRecordId(Long recordId) {
        this.recordId = recordId;
    }

    public ExerciseType getExerciseType() {
        return exerciseType;
    }

    public void setExerciseType(ExerciseType exerciseType) {
        this.exerciseType = exerciseType;
    }

    public LocalDate getExerciseDate() {
        return exerciseDate;
    }

    public void setExerciseDate(LocalDate exerciseDate) {
        this.exerciseDate = exerciseDate;
    }

    public Double getDistance() {
        return distance;
    }

    public void setDistance(Double distance) {
        this.distance = distance;
    }

    public Integer getCaloriesBurned() {
        return caloriesBurned;
    }

    public void setCaloriesBurned(Integer caloriesBurned) {
        this.caloriesBurned = caloriesBurned;
    }

    public Integer getDuration() {
        return duration;
    }

    public void setDuration(Integer duration) {
        this.duration = duration;
    }

    public AppUser getAppUser() {
        return appUser;
    }

    public void setAppUser(AppUser appUser) {
        this.appUser = appUser;
    }
}
