package com.example.exerciserecordapi.controller;

import com.example.exerciserecordapi.service.AppUserService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;
import com.example.exerciserecordapi.entity.AppUser;
import java.util.Map;
import org.springframework.security.web.csrf.CsrfToken;

@RestController
@RequestMapping("/api/auth")
public class AppUserController {

    private final AppUserService appUserService;

    public AppUserController(AppUserService appUserService) {
        this.appUserService = appUserService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> register(
            @RequestBody Map<String, String> request) {

        appUserService.register(
                request.get("userId"),
                request.get("userName"),
                request.get("password")
        );

        return Map.of(
                "message", "ユーザー登録が完了しました"
        );
    }

    @GetMapping("/me")
    public Map<String, String> getCurrentUser(
            Authentication authentication) {

        AppUser user = appUserService.getUserById(
                authentication.getName()
        );

        return Map.of(
                "userId", user.getUserId(),
                "userName", user.getUserName()
        );
    }

    @GetMapping("/csrf")
    public Map<String, String> getCsrfToken(CsrfToken token) {

        return Map.of(
                "headerName", token.getHeaderName(),
                "parameterName", token.getParameterName(),
                "token", token.getToken()
        );
    }

}
