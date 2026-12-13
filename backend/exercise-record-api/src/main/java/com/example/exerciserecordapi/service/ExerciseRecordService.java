package com.example.exerciserecordapi.service;

import com.example.exerciserecordapi.entity.ExerciseRecord;
import com.example.exerciserecordapi.repository.ExerciseRecordRepository;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import java.math.BigDecimal;
import com.example.exerciserecordapi.entity.ExerciseType;
import com.example.exerciserecordapi.repository.ExerciseTypeRepository;
import com.example.exerciserecordapi.entity.AppUser;
import com.example.exerciserecordapi.service.AppUserService;

import java.util.List;

@Service
public class ExerciseRecordService {

    private final ExerciseRecordRepository exerciseRecordRepository;
    private final ExerciseTypeRepository exerciseTypeRepository;
    private final AppUserService appUserService;

    public ExerciseRecordService(
            ExerciseRecordRepository exerciseRecordRepository,
            ExerciseTypeRepository exerciseTypeRepository,
            AppUserService appUserService) {

        this.exerciseRecordRepository = exerciseRecordRepository;
        this.exerciseTypeRepository = exerciseTypeRepository;
        this.appUserService = appUserService;
    }


    public List<ExerciseRecord> getAllExerciseRecords(String userId) {
        return exerciseRecordRepository.findByAppUser_UserId(userId);
    }

    public ExerciseRecord getExerciseRecordById(
            Long id, String userId) {

        return exerciseRecordRepository
                .findByRecordIdAndAppUser_UserId(id, userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "指定された運動記録が見つかりません。"
                ));
    }

    public ExerciseRecord createExerciseRecord(
            ExerciseRecord exerciseRecord, String userId) {

        validateDistance(exerciseRecord);

        ExerciseType exerciseType = findExerciseType(exerciseRecord);
        exerciseRecord.setExerciseType(exerciseType);

        AppUser appUser = appUserService.getUserById(userId);
        exerciseRecord.setAppUser(appUser);

        return exerciseRecordRepository.save(exerciseRecord);
    }

    public ExerciseRecord updateExerciseRecord(
            Long id, ExerciseRecord updatedRecord, String userId) {

        ExerciseRecord existingRecord = getExerciseRecordById(id, userId);

        validateDistance(updatedRecord);

        existingRecord.setExerciseDate(updatedRecord.getExerciseDate());
        ExerciseType exerciseType = findExerciseType(updatedRecord);
        existingRecord.setExerciseType(exerciseType);
        existingRecord.setDistance(updatedRecord.getDistance());
        existingRecord.setDuration(updatedRecord.getDuration());
        existingRecord.setCaloriesBurned(updatedRecord.getCaloriesBurned());

        return exerciseRecordRepository.save(existingRecord);
    }

    public void deleteExerciseRecord(Long id, String userId) {

        ExerciseRecord existingRecord = getExerciseRecordById(id, userId);

        exerciseRecordRepository.delete(existingRecord);
    }

    private void validateDistance(ExerciseRecord record) {

        Double distance = record.getDistance();

        if (distance == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "距離を入力してください"
            );
        }

        BigDecimal value = BigDecimal.valueOf(distance);

        if (value.compareTo(BigDecimal.ZERO) <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "距離は0より大きい数値を入力してください"
            );
        }

        if (value.stripTrailingZeros().scale() > 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "距離は小数点以下1桁まで入力してください"
            );
        }
    }

    private ExerciseType findExerciseType(ExerciseRecord record) {

        if (record.getExerciseType() == null ||
                record.getExerciseType().getTypeId() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "運動種別を選択してください"
            );
        }

        Long typeId = record.getExerciseType().getTypeId();

        return exerciseTypeRepository.findById(typeId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "指定された運動種別が見つかりません"
                ));
    }
}
