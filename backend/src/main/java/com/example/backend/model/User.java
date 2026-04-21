package com.example.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String block;
    private String room;
    private Double trustScore;
    private String avatarUrl;

    public User() {}

    public User(String name, String email, String block, String room, Double trustScore, String avatarUrl) {
        this.name = name;
        this.email = email;
        this.block = block;
        this.room = room;
        this.trustScore = trustScore;
        this.avatarUrl = avatarUrl;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getBlock() { return block; }
    public void setBlock(String block) { this.block = block; }
    public String getRoom() { return room; }
    public void setRoom(String room) { this.room = room; }
    public Double getTrustScore() { return trustScore; }
    public void setTrustScore(Double trustScore) { this.trustScore = trustScore; }
    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }
}
