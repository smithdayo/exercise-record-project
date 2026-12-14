package com.example.exerciserecordapi.config;

import com.example.exerciserecordapi.entity.ExerciseType;
import com.example.exerciserecordapi.repository.ExerciseTypeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class ExerciseTypeDataInitializer implements CommandLineRunner {

    private final ExerciseTypeRepository exerciseTypeRepository;

    public ExerciseTypeDataInitializer(
            ExerciseTypeRepository exerciseTypeRepository) {
        this.exerciseTypeRepository = exerciseTypeRepository;
    }

    @Override
    public void run(String... args) {

        // 運動種別がすでに登録されている場合は変更しない
        if (exerciseTypeRepository.count() > 0) {
            return;
        }

        // ランニングを登録
        ExerciseType running = new ExerciseType();
        running.setTypeName("ランニング");
        exerciseTypeRepository.save(running);

        // サイクリングを登録
        ExerciseType cycling = new ExerciseType();
        cycling.setTypeName("サイクリング");
        exerciseTypeRepository.save(cycling);
    }
}
