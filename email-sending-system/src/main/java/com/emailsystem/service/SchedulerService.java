package com.emailsystem.service;

import com.emailsystem.dto.ScheduledEmailRequest;
import com.emailsystem.entity.ScheduledEmail;
import com.emailsystem.repository.ScheduledEmailRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor

public class SchedulerService {

    private final ScheduledEmailRepository repository;

    private final EmailService emailService;

    public String scheduleEmail(
            ScheduledEmailRequest request
    ) {

        ScheduledEmail email =
                ScheduledEmail.builder()

                        .recipient(request.getRecipient())

                        .subject(request.getSubject())

                        .body(request.getBody())

                        .sendTime(
                                LocalDateTime.parse(
                                        request.getSendTime()
                                )
                        )

                        .sent(false)

                        .build();

        repository.save(email);

        return "Email Scheduled Successfully!";
    }

    @Scheduled(fixedRate = 60000)

    public void processScheduledEmails() {

        List<ScheduledEmail> emails =

                repository
                        .findBySendTimeBeforeAndSentFalse(
                                LocalDateTime.now()
                        );

        for (ScheduledEmail email : emails) {

            emailService.sendHtmlEmail(

                    email.getRecipient(),

                    email.getSubject(),

                    email.getBody()
            );

            email.setSent(true);

            repository.save(email);
        }
    }
}