package com.example.exerciserecordapi.service;

import com.example.exerciserecordapi.entity.AppUser;
import com.example.exerciserecordapi.repository.AppUserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AppUserService {

    private final AppUserRepository appUserRepository;
    private final PasswordEncoder passwordEncoder;

    public AppUserService(
            AppUserRepository appUserRepository,
            PasswordEncoder passwordEncoder) {

        this.appUserRepository = appUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public void register(
            String userId,
            String userName,
            String password) {

        if (userId == null || userId.isBlank()
                || userName == null || userName.isBlank()
                || password == null || password.isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "すべての項目を入力してください"
            );
        }

        if (appUserRepository.existsById(userId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "このユーザーIDはすでに使用されています"
            );
        }

        AppUser user = new AppUser();

        user.setUserId(userId);
        user.setUserName(userName);
        user.setPassword(passwordEncoder.encode(password));

        appUserRepository.save(user);
    }

    public AppUser getUserById(String userId) {

        return appUserRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "ユーザーが見つかりません"
                ));
    }
}
