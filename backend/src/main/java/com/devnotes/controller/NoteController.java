package com.devnotes.controller;

import com.devnotes.dto.NoteRequestDTO;
import com.devnotes.dto.NoteResponseDTO;
import com.devnotes.service.NoteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
public class NoteController {

    private final NoteService noteService;

    // ─── Create Note ─────────────────────────────────────────────────────────────

    @PostMapping
    public ResponseEntity<NoteResponseDTO> createNote(@Valid @RequestBody NoteRequestDTO requestDTO) {
        NoteResponseDTO created = noteService.createNote(requestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // ─── Get All Notes (paginated + sorted) ──────────────────────────────────────

    @GetMapping
    public ResponseEntity<Page<NoteResponseDTO>> getAllNotes(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {

        Sort sort = direction.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(noteService.getAllNotes(pageable));
    }

    // ─── Get Note by ID ───────────────────────────────────────────────────────────

    @GetMapping("/{id}")
    public ResponseEntity<NoteResponseDTO> getNoteById(@PathVariable String id) {
        return ResponseEntity.ok(noteService.getNoteById(id));
    }

    // ─── Update Note ─────────────────────────────────────────────────────────────

    @PutMapping("/{id}")
    public ResponseEntity<NoteResponseDTO> updateNote(
            @PathVariable String id,
            @Valid @RequestBody NoteRequestDTO requestDTO) {
        return ResponseEntity.ok(noteService.updateNote(id, requestDTO));
    }

    // ─── Delete Note ─────────────────────────────────────────────────────────────

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable String id) {
        noteService.deleteNote(id);
        return ResponseEntity.noContent().build();
    }

    // ─── Search ───────────────────────────────────────────────────────────────────

    @GetMapping("/search")
    public ResponseEntity<Page<NoteResponseDTO>> searchNotes(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {

        Sort sort = direction.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(noteService.searchNotes(keyword, pageable));
    }

    // ─── Filter by Language ───────────────────────────────────────────────────────

    @GetMapping("/language/{language}")
    public ResponseEntity<Page<NoteResponseDTO>> getNotesByLanguage(
            @PathVariable String language,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {

        Sort sort = direction.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(noteService.getNotesByLanguage(language, pageable));
    }

    // ─── Filter by Category ───────────────────────────────────────────────────────

    @GetMapping("/category/{category}")
    public ResponseEntity<Page<NoteResponseDTO>> getNotesByCategory(
            @PathVariable String category,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {

        Sort sort = direction.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(noteService.getNotesByCategory(category, pageable));
    }

    // ─── Toggle Favorite ─────────────────────────────────────────────────────────

    @PatchMapping("/{id}/favorite")
    public ResponseEntity<NoteResponseDTO> toggleFavorite(@PathVariable String id) {
        return ResponseEntity.ok(noteService.toggleFavorite(id));
    }

    // ─── Toggle Pin ──────────────────────────────────────────────────────────────

    @PatchMapping("/{id}/pin")
    public ResponseEntity<NoteResponseDTO> togglePin(@PathVariable String id) {
        return ResponseEntity.ok(noteService.togglePin(id));
    }
}
