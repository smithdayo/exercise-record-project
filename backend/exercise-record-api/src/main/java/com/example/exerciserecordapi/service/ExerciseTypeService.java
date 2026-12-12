package com.example.exerciserecordapi.service;

import com.example.exerciserecordapi.entity.ExerciseType;
import com.example.exerciserecordapi.repository.ExerciseTypeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExerciseTypeService {

    private final ExerciseTypeRepository exerciseTypeRepository;

    public ExerciseTypeService(ExerciseTypeRepository exerciseTypeRepository) {
        this.exerciseTypeRepository = exerciseTypeRepository;
    }

    public List<ExerciseType> getAllExerciseTypes() {
        return exerciseTypeRepository.findAll();
    }
}
