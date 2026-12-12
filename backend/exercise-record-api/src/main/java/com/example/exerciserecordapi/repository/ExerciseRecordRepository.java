package com.example.exerciserecordapi.repository;

import com.example.exerciserecordapi.entity.ExerciseRecord;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExerciseRecordRepository
        extends JpaRepository<ExerciseRecord, Long> {
}