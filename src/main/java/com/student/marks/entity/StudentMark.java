package com.student.marks.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

@Entity
@Table(name = "student_marks")
public class StudentMark {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Student name must not be blank")
    @Column(name = "student_name", nullable = false)
    private String studentName;

    @NotBlank(message = "Subject must not be blank")
    @Column(name = "subject", nullable = false)
    private String subject;

    @NotNull(message = "Marks must be provided")
    @Min(value = 0, message = "Marks cannot be less than 0")
    @Max(value = 100, message = "Marks cannot exceed 100")
    @Column(name = "marks", nullable = false)
    private Integer marks;

    @NotNull(message = "Exam date must be provided")
    @Column(name = "exam_date", nullable = false)
    private LocalDate examDate;

    public StudentMark() {
    }

    public StudentMark(String studentName, String subject, Integer marks, LocalDate examDate) {
        this.studentName = studentName;
        this.subject = subject;
        this.marks = marks;
        this.examDate = examDate;
    }

    public StudentMark(Long id, String studentName, String subject, Integer marks, LocalDate examDate) {
        this.id = id;
        this.studentName = studentName;
        this.subject = subject;
        this.marks = marks;
        this.examDate = examDate;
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
    }

    public LocalDate getExamDate() {
        return examDate;
    }

    public void setExamDate(LocalDate examDate) {
        this.examDate = examDate;
    }

    @Transient
    public String getResult() {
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

    @Override
    public String toString() {
        return "StudentMark{" +
                "id=" + id +
                ", studentName='" + studentName + '\'' +
                ", subject='" + subject + '\'' +
                ", marks=" + marks +
                ", examDate=" + examDate +
                '}';
    }
}
