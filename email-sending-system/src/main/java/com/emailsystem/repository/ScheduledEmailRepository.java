package com.emailsystem.repository;

import com.emailsystem.entity.ScheduledEmail;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface ScheduledEmailRepository
        extends JpaRepository<ScheduledEmail, Long> {

    List<ScheduledEmail>
    findBySendTimeBeforeAndSentFalse(
            LocalDateTime time
    );
}