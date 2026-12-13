package com.example.exerciserecordapi.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "app_users")

public class AppUser {

    @Id
    @Column(nullable = false, unique = true, length = 50)
    private String userId;

    @Column(nullable = false, length = 50)
    private String userName;

    @JsonIgnore
    @Column(nullable = false)
    private String password;

    public AppUser() {
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
