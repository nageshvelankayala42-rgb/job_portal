package com.jobportal.entity;

import jakarta.persistence.*;

@Entity @Table(name="candidate_profiles")
public class CandidateProfile {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @OneToOne(optional=false,fetch=FetchType.LAZY) @JoinColumn(name="user_id",nullable=false,unique=true) private User user;
 private String phone;
 @Column(columnDefinition="TEXT") private String skills;
 @Column(columnDefinition="TEXT") private String education;
 @Column(columnDefinition="TEXT") private String experience;
 private String resumePath;
 public Long getId(){return id;} public User getUser(){return user;} public void setUser(User v){user=v;} public String getPhone(){return phone;} public void setPhone(String v){phone=v;} public String getSkills(){return skills;} public void setSkills(String v){skills=v;} public String getEducation(){return education;} public void setEducation(String v){education=v;} public String getExperience(){return experience;} public void setExperience(String v){experience=v;} public String getResumePath(){return resumePath;} public void setResumePath(String v){resumePath=v;}
}
