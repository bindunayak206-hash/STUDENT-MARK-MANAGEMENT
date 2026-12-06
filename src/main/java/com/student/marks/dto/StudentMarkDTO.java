package com.student.marks.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public class StudentMarkDTO {

    private Long id;

    @NotBlank(message = "Student name must not be blank")
    @Size(min = 2, max = 100, message = "Student name must be between 2 and 100 characters")
    private String studentName;

    @NotBlank(message = "Subject must not be blank")
    @Size(min = 2, max = 50, message = "Subject must be between 2 and 50 characters")
    private String subject;

    @NotNull(message = "Marks must be provided")
    @Min(value = 0, message = "Marks must be between 0 and 100")
    @Max(value = 100, message = "Marks must be between 0 and 100")
    private Integer marks;

    @NotNull(message = "Exam date must be provided")
    private LocalDate examDate;

    private String result;

    public StudentMarkDTO() {
    }

    public StudentMarkDTO(Long id, String studentName, String subject, Integer marks, LocalDate examDate, String result) {
        this.id = id;
        this.studentName = studentName;
        this.subject = subject;
        this.marks = marks;
        this.examDate = examDate;
        this.result = result;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public Integer getMarks() {
        return marks;
    }

    public void setMarks(Integer marks) {
        this.marks = marks;
        this.result = computeResult(marks);
    }

    public LocalDate getExamDate() {
        return examDate;
    }

    public void setExamDate(LocalDate examDate) {
        this.examDate = examDate;
    }

    public String getResult() {
        if (result == null && marks != null) {
            return computeResult(marks);
        }
        return result;
    }

    public void setResult(String result) {
        this.result = result;
    }

    public static String computeResult(Integer marks) {
        if (marks == null) {
            return "N/A";
        }
        if (marks >= 75) {
            return "Distinction";
        } else if (marks >= 60) {
            return "First Class";
        } else if (marks >= 35) {
            return "Pass";
        } else {
            return "Fail";
        }
    }
}
