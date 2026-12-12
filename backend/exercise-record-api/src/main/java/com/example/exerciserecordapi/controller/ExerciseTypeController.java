package com.example.exerciserecordapi.controller;

import com.example.exerciserecordapi.entity.ExerciseType;
import com.example.exerciserecordapi.service.ExerciseTypeService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/exercise-types")

public class ExerciseTypeController {

    private final ExerciseTypeService exerciseTypeService;

    public ExerciseTypeController(ExerciseTypeService exerciseTypeService){
        this.exerciseTypeService = exerciseTypeService;
    }

    @GetMapping
    public List<ExerciseType> getAllExerciseTypes(){
        return exerciseTypeService.getAllExerciseTypes();
    }
}
