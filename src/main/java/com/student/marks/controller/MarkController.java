package com.student.marks.controller;

import com.student.marks.dto.StudentMarkDTO;
import com.student.marks.service.MarkService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/marks")
@CrossOrigin(origins = "*")
public class MarkController {

    private final MarkService markService;

    @Autowired
    public MarkController(MarkService markService) {
        this.markService = markService;
    }

    // 1. GET /api/v1/marks - Retrieve all student records (supports optional name search)
    @GetMapping
    public ResponseEntity<List<StudentMarkDTO>> getAllMarks(@RequestParam(value = "search", required = false) String search) {
        if (search != null && !search.trim().isEmpty()) {
            return ResponseEntity.ok(markService.searchByName(search));
        }
        return ResponseEntity.ok(markService.getAllMarks());
    }

    // 2. GET /api/v1/marks/{id} - Retrieve a student by ID
    @GetMapping("/{id}")
    public ResponseEntity<StudentMarkDTO> getMarkById(@PathVariable("id") Long id) {
        return ResponseEntity.ok(markService.getMarkById(id));
    }

    // 3. POST /api/v1/marks - Add a new student record
    @PostMapping
    public ResponseEntity<StudentMarkDTO> createMark(@Valid @RequestBody StudentMarkDTO dto) {
        StudentMarkDTO created = markService.createMark(dto);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // 4. PUT /api/v1/marks/{id} - Update student details
    @PutMapping("/{id}")
    public ResponseEntity<StudentMarkDTO> updateMark(@PathVariable("id") Long id, @Valid @RequestBody StudentMarkDTO dto) {
        StudentMarkDTO updated = markService.updateMark(id, dto);
        return ResponseEntity.ok(updated);
    }

    // 5. DELETE /api/v1/marks/{id} - Delete a student record
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMark(@PathVariable("id") Long id) {
        markService.deleteMark(id);
        return ResponseEntity.noContent().build();
    }

    // 6. GET /api/v1/marks/reports/threshold?minMarks=60 - Retrieve students scoring above the specified marks
    @GetMapping("/reports/threshold")
    public ResponseEntity<List<StudentMarkDTO>> getMarksByThreshold(@RequestParam(value = "minMarks", defaultValue = "0") Integer minMarks) {
        return ResponseEntity.ok(markService.getReportsByThreshold(minMarks));
    }

    // 7. GET /api/v1/marks/reports/subject?subject=Java - Retrieve subject-wise student records
    @GetMapping("/reports/subject")
    public ResponseEntity<List<StudentMarkDTO>> getMarksBySubject(@RequestParam("subject") String subject) {
        return ResponseEntity.ok(markService.getReportsBySubject(subject));
    }

    // 8. GET /api/v1/marks/reports/top?limit=5 - Retrieve top N scorers in descending order
    @GetMapping("/reports/top")
    public ResponseEntity<List<StudentMarkDTO>> getTopScorers(@RequestParam(value = "limit", defaultValue = "5") int limit) {
        return ResponseEntity.ok(markService.getTopScorers(limit));
    }

    // 9. GET /api/v1/marks/stats - Dashboard summary metrics
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        return ResponseEntity.ok(markService.getDashboardStats());
    }

    // 10. GET /api/v1/marks/subjects - Distinct subject list
    @GetMapping("/subjects")
    public ResponseEntity<List<String>> getDistinctSubjects() {
        return ResponseEntity.ok(markService.getAllSubjects());
    }
}
