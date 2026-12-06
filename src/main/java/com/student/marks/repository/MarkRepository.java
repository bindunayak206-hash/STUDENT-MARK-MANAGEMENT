package com.student.marks.repository;

import com.student.marks.entity.StudentMark;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MarkRepository extends JpaRepository<StudentMark, Long> {

    // Derived query methods as requested
    List<StudentMark> findByMarksGreaterThanEqual(Integer marks);

    List<StudentMark> findBySubjectIgnoreCase(String subject);

    List<StudentMark> findByOrderByMarksDesc(Pageable pageable);

    // Additional convenient derived search method
    List<StudentMark> findByStudentNameContainingIgnoreCase(String studentName);

    @Query("SELECT DISTINCT s.subject FROM StudentMark s ORDER BY s.subject ASC")
    List<String> findDistinctSubjects();
}
