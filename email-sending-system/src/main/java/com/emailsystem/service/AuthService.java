package com.emailsystem.service;

import com.emailsystem.dto.RegisterRequest;
import com.emailsystem.dto.LoginRequest;
import com.emailsystem.entity.User;
import com.emailsystem.repository.UserRepository;
import com.emailsystem.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor

public class AuthService {
	private final JwtUtil jwtUtil;
    private final UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();
    public String login(LoginRequest request) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {

            return "User Not Found!";
        }

        boolean matches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        if (!matches) {

            return "Invalid Password!";
        }

        return jwtUtil.generateToken(
                user.getEmail()
        );
    }
    public String resetPassword(
            String email,
            String newPassword
    ) {

        User user = userRepository
                .findByEmail(email)
                .orElse(null);

        if (user == null) {

            return "User Not Found!";
        }

        user.setPassword(
                passwordEncoder.encode(newPassword)
        );

        userRepository.save(user);

        return "Password Reset Successfully!";
    }
    public String register(RegisterRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return "Email already exists!";
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .verified(false)
                .build();

        userRepository.save(user);

        return "User Registered Successfully!";
    }
}