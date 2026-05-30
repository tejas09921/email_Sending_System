package com.emailsystem.service;

import com.emailsystem.dto.EmailRequest;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.core.io.FileSystemResource;

import java.io.File;
@Service
@RequiredArgsConstructor

public class EmailService {

    private final JavaMailSender mailSender;

    public String sendEmail(EmailRequest request) {

        try {

            SimpleMailMessage message =
                    new SimpleMailMessage();

            message.setTo(request.getTo());
            message.setSubject(request.getSubject());
            message.setText(request.getBody());

            mailSender.send(message);

            return "Simple Email Sent Successfully!";

        } catch (Exception e) {

            return e.getMessage();
        }
    }
    public String sendAttachmentEmail(
            String to,
            String subject,
            String body,
            String filePath
    ) {

        try {

            MimeMessage message =
                    mailSender.createMimeMessage();

            MimeMessageHelper helper =
                    new MimeMessageHelper(
                            message,
                            true
                    );

            helper.setTo(to);

            helper.setSubject(subject);

            helper.setText(body);

            FileSystemResource file =
                    new FileSystemResource(
                            new File(filePath)
                    );

            helper.addAttachment(
                    file.getFilename(),
                    file
            );

            mailSender.send(message);

            return "Attachment Email Sent Successfully!";

        } catch (Exception e) {

            return e.getMessage();
        }
    }

    public String sendHtmlEmail(
            String to,
            String subject,
            String htmlContent
    ) {

        try {

            MimeMessage message =
                    mailSender.createMimeMessage();

            MimeMessageHelper helper =
                    new MimeMessageHelper(message, true);

            helper.setTo(to);

            helper.setSubject(subject);

            helper.setText(htmlContent, true);

            mailSender.send(message);

            return "HTML Email Sent Successfully!";

        } catch (Exception e) {

            return e.getMessage();
        }
    }
}