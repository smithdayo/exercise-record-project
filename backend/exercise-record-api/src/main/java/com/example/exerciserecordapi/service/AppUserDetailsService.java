package com.example.exerciserecordapi.service;

import com.example.exerciserecordapi.entity.AppUser;
import com.example.exerciserecordapi.repository.AppUserRepository;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class AppUserDetailsService implements UserDetailsService {

    private final AppUserRepository appUserRepository;

    public AppUserDetailsService(AppUserRepository appUserRepository) {
        this.appUserRepository = appUserRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String userId)
            throws UsernameNotFoundException {

        AppUser appUser = appUserRepository.findByUserId(userId)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "ユーザーが見つかりません"
                        )
                );

        return User.withUsername(appUser.getUserId())
                .password(appUser.getPassword())
                .roles("USER")
                .build();
    }
}