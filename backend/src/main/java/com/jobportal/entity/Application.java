package com.jobportal.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity @Table(name="applications", uniqueConstraints=@UniqueConstraint(name="uk_application_job_candidate",columnNames={"job_id","candidate_id"}))
public class Application {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false,fetch=FetchType.LAZY) @JoinColumn(name="job_id",nullable=false) private Job job;
 @ManyToOne(optional=false,fetch=FetchType.LAZY) @JoinColumn(name="candidate_id",nullable=false) private User candidate;
 @Enumerated(EnumType.STRING) @Column(nullable=false) private ApplicationStatus status;
 @Column(nullable=false,updatable=false) private Instant appliedAt;
 @PrePersist void applied(){appliedAt=Instant.now(); if(status==null)status=ApplicationStatus.APPLIED;}
 public Long getId(){return id;} public Job getJob(){return job;} public void setJob(Job v){job=v;} public User getCandidate(){return candidate;} public void setCandidate(User v){candidate=v;} public ApplicationStatus getStatus(){return status;} public void setStatus(ApplicationStatus v){status=v;} public Instant getAppliedAt(){return appliedAt;}
}
