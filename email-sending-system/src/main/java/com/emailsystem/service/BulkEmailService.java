package com.emailsystem.service;

import com.emailsystem.dto.BulkEmailRequest;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor

public class BulkEmailService {

    private final EmailService emailService;

    public String sendBulkEmails(
            BulkEmailRequest request
    ) {

        int success = 0;

        int failed = 0;

        for (String email : request.getEmails()) {

            try {

                emailService.sendHtmlEmail(

                        email,

                        request.getSubject(),

                        request.getBody()
                );

                success++;

            } catch (Exception e) {

                failed++;
            }
        }

        return "Bulk Email Completed : "
                + success
                + " Success, "
                + failed
                + " Failed";
    }
}