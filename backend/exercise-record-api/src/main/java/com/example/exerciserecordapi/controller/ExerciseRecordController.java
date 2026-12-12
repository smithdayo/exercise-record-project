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


import java.util.List;

@RestController
@RequestMapping("/api/exercise-records")

public class ExerciseRecordController {

    private final ExerciseRecordService exerciseRecordService;

    public ExerciseRecordController(ExerciseRecordService exerciseRecordService){
        this.exerciseRecordService = exerciseRecordService;
    }

    @GetMapping
    public List<ExerciseRecord> getAllExerciseRecords(){
        return exerciseRecordService.getAllExerciseRecords();
    }

    @GetMapping("/{id}")
    public ExerciseRecord getExerciseRecordById(@PathVariable Long id) {
        return exerciseRecordService.getExerciseRecordById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ExerciseRecord createExerciseRecord(
            @Valid @RequestBody ExerciseRecord exerciseRecord) {

        return exerciseRecordService.createExerciseRecord(exerciseRecord);
    }

    @PutMapping("/{id}")
    public ExerciseRecord updateExerciseRecord(
            @PathVariable Long id,
            @Valid @RequestBody ExerciseRecord exerciseRecord) {

        return exerciseRecordService.updateExerciseRecord(id, exerciseRecord);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExerciseRecord(@PathVariable Long id) {

        exerciseRecordService.deleteExerciseRecord(id);

        return ResponseEntity.ok().build();
    }

}
