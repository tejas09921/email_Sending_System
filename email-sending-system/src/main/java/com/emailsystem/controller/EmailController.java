package com.emailsystem.controller;

import com.emailsystem.dto.EmailRequest;
import com.emailsystem.dto.BulkEmailRequest;
import com.emailsystem.dto.ScheduledEmailRequest;
import com.emailsystem.service.BulkEmailService;
import com.emailsystem.service.EmailService;
import com.emailsystem.service.SchedulerService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/email")
@RequiredArgsConstructor

public class EmailController {
	private final BulkEmailService bulkEmailService;
    private final EmailService emailService;
    
    private final SchedulerService schedulerService;
    @PostMapping("/schedule")
    public String scheduleEmail(
            @RequestBody ScheduledEmailRequest request
    ) {

        return schedulerService
                .scheduleEmail(request);
    }
    @PostMapping("/send-bulk")
    public String sendBulkEmails(
            @RequestBody BulkEmailRequest request
    ) {

        return bulkEmailService
                .sendBulkEmails(request);
    }
    @PostMapping("/send-html")
    public String sendHtmlEmail() {

        String html = """
                
                <html>
                    <body>
                    
                        <h1 style='color:green'>
                            Welcome Tejas 🚀
                        </h1>
                        
                        <p>
                            Professional HTML Email Working Successfully!
                        </p>
                        
                    </body>
                </html>
                """;

        return emailService.sendHtmlEmail(
                "receiver@gmail.com",
                "HTML EMAIL",
                html
        );
    }
    @PostMapping("/send-attachment")
    public String sendAttachmentEmail() {

        String filePath =
                "src/main/resources/uploads/resume.pdf";

        return emailService.sendAttachmentEmail(

                "receiver@gmail.com",

                "Resume Attachment",

                "Please check attachment.",

                filePath
        );
    }
    @GetMapping("/secure")
    public String secureApi() {

        return "Protected API Accessed Successfully!";
    }
    @PostMapping("/send")
    public String sendEmail(
            @RequestBody EmailRequest request
    ) {

        return emailService.sendEmail(request);
    }
}