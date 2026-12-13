package com.example.exerciserecordapi.controller;

import com.example.exerciserecordapi.entity.ExerciseRecord;
import com.example.exerciserecordapi.service.ExerciseRecordService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.http.ResponseEntity;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;


import java.util.List;

@RestController
@RequestMapping("/api/exercise-records")

public class ExerciseRecordController {

    private final ExerciseRecordService exerciseRecordService;

    public ExerciseRecordController(ExerciseRecordService exerciseRecordService){
        this.exerciseRecordService = exerciseRecordService;
    }

    @GetMapping
    public List<ExerciseRecord> getAllExerciseRecords(
            Authentication authentication) {

        return exerciseRecordService.getAllExerciseRecords(
                authentication.getName()
        );
    }


    @GetMapping("/{id}")
    public ExerciseRecord getExerciseRecordById(
            @PathVariable Long id,
            Authentication authentication) {

        return exerciseRecordService.getExerciseRecordById(
                id,
                authentication.getName()
        );
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ExerciseRecord createExerciseRecord(
            @Valid @RequestBody ExerciseRecord exerciseRecord,
            Authentication authentication) {

        return exerciseRecordService.createExerciseRecord(
                exerciseRecord,
                authentication.getName()
        );
    }

    @PutMapping("/{id}")
    public ExerciseRecord updateExerciseRecord(
            @PathVariable Long id,
            @Valid @RequestBody ExerciseRecord exerciseRecord,
            Authentication authentication) {

        return exerciseRecordService.updateExerciseRecord(
                id,
                exerciseRecord,
                authentication.getName()
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExerciseRecord(
            @PathVariable Long id,
            Authentication authentication) {

        exerciseRecordService.deleteExerciseRecord(
                id,
                authentication.getName()
        );

        return ResponseEntity.ok().build();
    }

}
