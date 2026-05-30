package com.emailsystem.service;

import com.emailsystem.entity.OTP;
import com.emailsystem.repository.OTPRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Random;

@Service
@RequiredArgsConstructor

public class OTPService {

    private final OTPRepository otpRepository;

    private final EmailService emailService;

    public String sendOtp(String email) {

        Random random = new Random();

        int otpValue = 100000 + random.nextInt(900000);

        String otp = String.valueOf(otpValue);

        OTP otpEntity = OTP.builder()
                .email(email)
                .otpCode(otp)
                .build();

        otpRepository.save(otpEntity);

        String html = """
                
                <html>
                    <body>
                    
                        <h2>Your OTP Code</h2>
                        
                        <h1 style='color:blue'>
                            %s
                        </h1>
                        
                    </body>
                </html>
                """.formatted(otp);

        emailService.sendHtmlEmail(
                email,
                "OTP Verification",
                html
        );

        return "OTP Sent Successfully!";
    }

    public String verifyOtp(
            String email,
            String otp
    ) {

        OTP savedOtp = otpRepository
                .findByEmail(email)
                .orElse(null);

        if (savedOtp == null) {
            return "OTP Not Found!";
        }

        if (savedOtp.getOtpCode().equals(otp)) {

            otpRepository.delete(savedOtp);

            return "OTP Verified Successfully!";
        }

        return "Invalid OTP!";
    }
}