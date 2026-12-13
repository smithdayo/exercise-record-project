package com.example.exerciserecordapi.repository;

import com.example.exerciserecordapi.entity.ExerciseRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ExerciseRecordRepository
        extends JpaRepository<ExerciseRecord, Long> {

    List<ExerciseRecord> findByAppUser_UserId(String userId);

    Optional<ExerciseRecord> findByRecordIdAndAppUser_UserId(
            Long recordId,
            String userId
    );
}