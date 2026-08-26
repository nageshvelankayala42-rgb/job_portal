package com.jobportal.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.math.BigDecimal;
import java.time.Instant;

@Entity @Table(name = "jobs", indexes = {@Index(name="idx_job_location", columnList="location"), @Index(name="idx_job_type", columnList="employmentType")})
public class Job {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank @Column(nullable=false) private String title;
 @NotBlank @Column(nullable=false) private String company;
 @NotBlank @Column(nullable=false) private String location;
 @NotBlank @Column(nullable=false, columnDefinition="TEXT") private String description;
 @Column(columnDefinition="TEXT") private String skills;
 private BigDecimal salary;
 @Enumerated(EnumType.STRING) @Column(nullable=false) private EmploymentType employmentType;
 @Column(nullable=false,updatable=false) private Instant postedAt;
 @ManyToOne(optional=false,fetch=FetchType.LAZY) @JoinColumn(name="created_by",nullable=false) private User createdBy;
 @PrePersist void posted(){postedAt=Instant.now();}
 public Long getId(){return id;} public String getTitle(){return title;} public void setTitle(String v){title=v;} public String getCompany(){return company;} public void setCompany(String v){company=v;} public String getLocation(){return location;} public void setLocation(String v){location=v;} public String getDescription(){return description;} public void setDescription(String v){description=v;} public String getSkills(){return skills;} public void setSkills(String v){skills=v;} public BigDecimal getSalary(){return salary;} public void setSalary(BigDecimal v){salary=v;} public EmploymentType getEmploymentType(){return employmentType;} public void setEmploymentType(EmploymentType v){employmentType=v;} public Instant getPostedAt(){return postedAt;} public User getCreatedBy(){return createdBy;} public void setCreatedBy(User v){createdBy=v;}
}
