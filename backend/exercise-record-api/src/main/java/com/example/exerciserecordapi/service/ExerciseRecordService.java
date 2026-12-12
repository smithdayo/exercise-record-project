package com.example.exerciserecordapi.service;

import com.example.exerciserecordapi.entity.ExerciseRecord;
import com.example.exerciserecordapi.repository.ExerciseRecordRepository;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ExerciseRecordService {

    private final ExerciseRecordRepository exerciseRecordRepository;

    public ExerciseRecordService(ExerciseRecordRepository exerciseRecordRepository) {
        this.exerciseRecordRepository = exerciseRecordRepository;
    }

    public List<ExerciseRecord> getAllExerciseRecords() {
        return exerciseRecordRepository.findAll();
    }

    public ExerciseRecord getExerciseRecordById(Long id) {
        return exerciseRecordRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "指定された運動記録が見つかりません。"
                ));
    }

    public ExerciseRecord createExerciseRecord(ExerciseRecord exerciseRecord) {
        return exerciseRecordRepository.save(exerciseRecord);
    }

    public ExerciseRecord updateExerciseRecord(Long id, ExerciseRecord updatedRecord) {

        ExerciseRecord existingRecord = getExerciseRecordById(id);

        existingRecord.setExerciseDate(updatedRecord.getExerciseDate());
        existingRecord.setExerciseType(updatedRecord.getExerciseType());
        existingRecord.setDistance(updatedRecord.getDistance());
        existingRecord.setDuration(updatedRecord.getDuration());
        existingRecord.setCaloriesBurned(updatedRecord.getCaloriesBurned());

        return exerciseRecordRepository.save(existingRecord);
    }

    public void deleteExerciseRecord(Long id) {

        ExerciseRecord existingRecord = getExerciseRecordById(id);

        exerciseRecordRepository.delete(existingRecord);
    }
}
