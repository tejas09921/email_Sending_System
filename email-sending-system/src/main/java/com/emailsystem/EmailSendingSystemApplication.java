package com.emailsystem;


import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.scheduling.annotation.EnableScheduling;



@SpringBootApplication
@EnableScheduling
public class EmailSendingSystemApplication {

	public static void main(String[] args) {
		SpringApplication.run(EmailSendingSystemApplication.class, args);
	}

}
