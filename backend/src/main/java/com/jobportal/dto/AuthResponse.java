package com.jobportal.dto; import com.jobportal.entity.UserRole; public record AuthResponse(String token,Long id,String name,String email,UserRole role){}
