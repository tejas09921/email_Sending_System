package com.emailsystem.dto;

import lombok.Data;

@Data
public class ScheduledEmailRequest {

    private String recipient;

    private String subject;

    private String body;

    private String sendTime;
}