package com.emailsystem.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "otp")

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder

public class OTP {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;

    private String otpCode;
}