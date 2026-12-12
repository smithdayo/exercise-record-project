package com.example.exerciserecordapi.repository;

import com.example.exerciserecordapi.entity.ExerciseType;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExerciseTypeRepository
        extends JpaRepository<ExerciseType, Long> {
}