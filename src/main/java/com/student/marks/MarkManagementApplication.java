package com.student.marks;

import com.student.marks.entity.StudentMark;
import com.student.marks.repository.MarkRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.LocalDate;
import java.util.Arrays;

@SpringBootApplication
public class MarkManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(MarkManagementApplication.class, args);
    }

    @Bean
    public CommandLineRunner initSampleData(MarkRepository markRepository) {
        return args -> {
            if (markRepository.count() == 0) {
                // Insert requested sample records:
                // 1. Aravind - Java - 88 - 2026-11-10
                // 2. Bhavana - Python - 91 - 2026-11-11
                // 3. Rahul - Database - 76 - 2026-11-12
                // 4. Sneha - Java - 65 - 2026-11-13
                // 5. Priya - Python - 42 - 2026-11-14

                StudentMark s1 = new StudentMark("Aravind", "Java", 88, LocalDate.of(2026, 11, 10));
                StudentMark s2 = new StudentMark("Bhavana", "Python", 91, LocalDate.of(2026, 11, 11));
                StudentMark s3 = new StudentMark("Rahul", "Database", 76, LocalDate.of(2026, 11, 12));
                StudentMark s4 = new StudentMark("Sneha", "Java", 65, LocalDate.of(2026, 11, 13));
                StudentMark s5 = new StudentMark("Priya", "Python", 42, LocalDate.of(2026, 11, 14));

                markRepository.saveAll(Arrays.asList(s1, s2, s3, s4, s5));
                System.out.println(">>> Sample student mark records initialized successfully.");
            }
        };
    }
}
