package com.jobportal.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import java.time.Instant;

@Entity @Table(name = "users", uniqueConstraints = @UniqueConstraint(name = "uk_users_email", columnNames = "email"))
public class User {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
  @NotBlank @Column(nullable = false) private String name;
  @Email @NotBlank @Column(nullable = false, unique = true) private String email;
  @NotBlank @Column(nullable = false) private String password;
  @Enumerated(EnumType.STRING) @Column(nullable = false) private UserRole role;
  @Column(nullable = false, updatable = false) private Instant createdAt;
  @PrePersist void created() { createdAt = Instant.now(); }
  public Long getId(){return id;} public String getName(){return name;} public void setName(String v){name=v;} public String getEmail(){return email;} public void setEmail(String v){email=v.toLowerCase();} public String getPassword(){return password;} public void setPassword(String v){password=v;} public UserRole getRole(){return role;} public void setRole(UserRole v){role=v;} public Instant getCreatedAt(){return createdAt;}
}
