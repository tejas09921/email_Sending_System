package com.emailsystem.controller;

import com.emailsystem.dto.RegisterRequest;
import com.emailsystem.dto.OtpRequest;
import com.emailsystem.service.AuthService;
import com.emailsystem.service.OTPService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.emailsystem.dto.LoginRequest;
import com.emailsystem.dto.ResetPasswordRequest;
import com.emailsystem.dto.VerifyOtpRequest;
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor

public class AuthController {

    private final AuthService authService;
    private final OTPService otpService;
    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request) {

        return authService.register(request);
    }
    @PostMapping("/reset-password")
    public String resetPassword(
            @RequestBody ResetPasswordRequest request
    ) {

        return authService.resetPassword(
                request.getEmail(),
                request.getNewPassword()
        );
    }
    @PostMapping("/login")
    public String login(
            @RequestBody LoginRequest request
    ) {

        return authService.login(request);
    }
    @PostMapping("/send-otp")
    public String sendOtp(
            @RequestBody OtpRequest request
    ) {

        return otpService.sendOtp(
                request.getEmail()
        );
    }

    @PostMapping("/verify-otp")
    public String verifyOtp(
            @RequestBody VerifyOtpRequest request
    ) {

        return otpService.verifyOtp(
                request.getEmail(),
                request.getOtp()
        );
    }
}