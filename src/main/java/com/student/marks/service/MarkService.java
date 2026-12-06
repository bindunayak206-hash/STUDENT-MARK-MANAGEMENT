package com.student.marks.service;

import com.student.marks.dto.StudentMarkDTO;
import com.student.marks.entity.StudentMark;
import com.student.marks.exception.ResourceNotFoundException;
import com.student.marks.repository.MarkRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
public class MarkService {

    private final MarkRepository markRepository;

    @Autowired
    public MarkService(MarkRepository markRepository) {
        this.markRepository = markRepository;
    }

    public List<StudentMarkDTO> getAllMarks() {
        return markRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public StudentMarkDTO getMarkById(Long id) {
        StudentMark mark = markRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student mark record not found with id: " + id));
        return convertToDTO(mark);
    }

    public StudentMarkDTO createMark(StudentMarkDTO dto) {
        StudentMark mark = convertToEntity(dto);
        mark.setId(null); // Ensure ID is auto-generated
        StudentMark saved = markRepository.save(mark);
        return convertToDTO(saved);
    }

    public StudentMarkDTO updateMark(Long id, StudentMarkDTO dto) {
        StudentMark existing = markRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student mark record not found with id: " + id));

        existing.setStudentName(dto.getStudentName());
        existing.setSubject(dto.getSubject());
        existing.setMarks(dto.getMarks());
        existing.setExamDate(dto.getExamDate());

        StudentMark updated = markRepository.save(existing);
        return convertToDTO(updated);
    }

    public void deleteMark(Long id) {
        if (!markRepository.existsById(id)) {
            throw new ResourceNotFoundException("Student mark record not found with id: " + id);
        }
        markRepository.deleteById(id);
    }

    public List<StudentMarkDTO> getReportsByThreshold(Integer minMarks) {
        if (minMarks == null) {
            minMarks = 0;
        }
        return markRepository.findByMarksGreaterThanEqual(minMarks)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<StudentMarkDTO> getReportsBySubject(String subject) {
        if (subject == null || subject.trim().isEmpty()) {
            return getAllMarks();
        }
        return markRepository.findBySubjectIgnoreCase(subject.trim())
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<StudentMarkDTO> getTopScorers(int limit) {
        if (limit <= 0) {
            limit = 5;
        }
        return markRepository.findByOrderByMarksDesc(PageRequest.of(0, limit))
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<StudentMarkDTO> searchByName(String name) {
        if (name == null || name.trim().isEmpty()) {
            return getAllMarks();
        }
        return markRepository.findByStudentNameContainingIgnoreCase(name.trim())
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<String> getAllSubjects() {
        return markRepository.findDistinctSubjects();
    }

    public Map<String, Object> getDashboardStats() {
        List<StudentMark> all = markRepository.findAll();
        Map<String, Object> stats = new HashMap<>();

        long totalStudents = all.size();
        long totalSubjects = all.stream().map(s -> s.getSubject().trim().toLowerCase()).distinct().count();
        double avgMarks = all.isEmpty() ? 0.0 : all.stream().mapToInt(StudentMark::getMarks).average().orElse(0.0);

        StudentMark topScorer = all.stream()
                .max(Comparator.comparingInt(StudentMark::getMarks))
                .orElse(null);

        stats.put("totalStudents", totalStudents);
        stats.put("totalSubjects", totalSubjects);
        stats.put("averageMarks", Math.round(avgMarks * 10.0) / 10.0);
        if (topScorer != null) {
            stats.put("topScorerName", topScorer.getStudentName());
            stats.put("topScorerMarks", topScorer.getMarks());
            stats.put("topScorerSubject", topScorer.getSubject());
        } else {
            stats.put("topScorerName", "N/A");
            stats.put("topScorerMarks", 0);
            stats.put("topScorerSubject", "N/A");
        }

        // Grade counts
        long distinctionCount = all.stream().filter(s -> s.getMarks() >= 75).count();
        long firstClassCount = all.stream().filter(s -> s.getMarks() >= 60 && s.getMarks() < 75).count();
        long passCount = all.stream().filter(s -> s.getMarks() >= 35 && s.getMarks() < 60).count();
        long failCount = all.stream().filter(s -> s.getMarks() < 35).count();

        stats.put("distinctionCount", distinctionCount);
        stats.put("firstClassCount", firstClassCount);
        stats.put("passCount", passCount);
        stats.put("failCount", failCount);

        return stats;
    }

    public StudentMarkDTO convertToDTO(StudentMark entity) {
        StudentMarkDTO dto = new StudentMarkDTO();
        dto.setId(entity.getId());
        dto.setStudentName(entity.getStudentName());
        dto.setSubject(entity.getSubject());
        dto.setMarks(entity.getMarks());
        dto.setExamDate(entity.getExamDate());
        dto.setResult(entity.getResult());
        return dto;
    }

    public StudentMark convertToEntity(StudentMarkDTO dto) {
        StudentMark entity = new StudentMark();
        entity.setId(dto.getId());
        entity.setStudentName(dto.getStudentName());
        entity.setSubject(dto.getSubject());
        entity.setMarks(dto.getMarks());
        entity.setExamDate(dto.getExamDate());
        return entity;
    }
}
