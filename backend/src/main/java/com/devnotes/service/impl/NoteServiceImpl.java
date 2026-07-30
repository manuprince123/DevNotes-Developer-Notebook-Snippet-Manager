package com.devnotes.service.impl;

import com.devnotes.dto.DashboardDTO;
import com.devnotes.dto.NoteRequestDTO;
import com.devnotes.dto.NoteResponseDTO;
import com.devnotes.exception.ResourceNotFoundException;
import com.devnotes.model.Note;
import com.devnotes.repository.NoteRepository;
import com.devnotes.service.NoteService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class NoteServiceImpl implements NoteService {

    private final NoteRepository noteRepository;

    // ─── Create ─────────────────────────────────────────────────────────────────────

    @Override
    public NoteResponseDTO createNote(NoteRequestDTO requestDTO) {
        log.info("Creating note with title: '{}'", requestDTO.getTitle());

        Note note = Note.builder()
                .title(requestDTO.getTitle())
                .description(requestDTO.getDescription())
                .language(requestDTO.getLanguage())
                .category(requestDTO.getCategory())
                .code(requestDTO.getCode())
                .favorite(requestDTO.isFavorite())
                .pinned(requestDTO.isPinned())
                .tags(requestDTO.getTags())
                .build();

        Note saved = noteRepository.save(note);
        log.info("Note created successfully with id: '{}'", saved.getId());
        return mapToResponseDTO(saved);
    }

    // ─── Read ────────────────────────────────────────────────────────────────────

    @Override
    public Page<NoteResponseDTO> getAllNotes(Pageable pageable) {
        log.debug("Fetching all notes — page: {}, size: {}", pageable.getPageNumber(), pageable.getPageSize());
        return noteRepository.findAll(pageable).map(this::mapToResponseDTO);
    }

    @Override
    public NoteResponseDTO getNoteById(String id) {
        log.debug("Fetching note by id: '{}'", id);
        Note note = findNoteOrThrow(id);
        return mapToResponseDTO(note);
    }

    // ─── Update ──────────────────────────────────────────────────────────────────

    @Override
    public NoteResponseDTO updateNote(String id, NoteRequestDTO requestDTO) {
        log.info("Updating note with id: '{}'", id);
        Note existing = findNoteOrThrow(id);

        existing.setTitle(requestDTO.getTitle());
        existing.setDescription(requestDTO.getDescription());
        existing.setLanguage(requestDTO.getLanguage());
        existing.setCategory(requestDTO.getCategory());
        existing.setCode(requestDTO.getCode());
        existing.setFavorite(requestDTO.isFavorite());
        existing.setPinned(requestDTO.isPinned());
        existing.setTags(requestDTO.getTags());

        Note updated = noteRepository.save(existing);
        log.info("Note updated successfully with id: '{}'", updated.getId());
        return mapToResponseDTO(updated);
    }

    // ─── Delete ──────────────────────────────────────────────────────────────────

    @Override
    public void deleteNote(String id) {
        log.info("Deleting note with id: '{}'", id);
        Note note = findNoteOrThrow(id);
        noteRepository.delete(note);
        log.info("Note deleted successfully with id: '{}'", id);
    }

    // ─── Search & Filter ─────────────────────────────────────────────────────────

    @Override
    public Page<NoteResponseDTO> searchNotes(String keyword, Pageable pageable) {
        log.debug("Searching notes with keyword: '{}'", keyword);
        return noteRepository.searchNotes(keyword, pageable).map(this::mapToResponseDTO);
    }

    @Override
    public Page<NoteResponseDTO> getNotesByLanguage(String language, Pageable pageable) {
        log.debug("Filtering notes by language: '{}'", language);
        return noteRepository.findByLanguage(language, pageable).map(this::mapToResponseDTO);
    }

    @Override
    public Page<NoteResponseDTO> getNotesByCategory(String category, Pageable pageable) {
        log.debug("Filtering notes by category: '{}'", category);
        return noteRepository.findByCategory(category, pageable).map(this::mapToResponseDTO);
    }

    // ─── Toggle Favorite ─────────────────────────────────────────────────────────

    @Override
    public NoteResponseDTO toggleFavorite(String id) {
        Note note = findNoteOrThrow(id);
        note.setFavorite(!note.isFavorite());
        Note saved = noteRepository.save(note);
        log.info("Toggled favorite for note '{}' → {}", id, saved.isFavorite());
        return mapToResponseDTO(saved);
    }

    // ─── Toggle Pin ──────────────────────────────────────────────────────────────

    @Override
    public NoteResponseDTO togglePin(String id) {
        Note note = findNoteOrThrow(id);
        note.setPinned(!note.isPinned());
        Note saved = noteRepository.save(note);
        log.info("Toggled pin for note '{}' → {}", id, saved.isPinned());
        return mapToResponseDTO(saved);
    }

    // ─── Dashboard Stats ─────────────────────────────────────────────────────────

    @Override
    public DashboardDTO getDashboardStats() {
        log.debug("Generating dashboard statistics");

        long totalNotes = noteRepository.count();
        long favorites  = noteRepository.countByFavoriteTrue();
        long pinned     = noteRepository.countByPinnedTrue();

        return DashboardDTO.builder()
                .totalNotes(totalNotes)
                .favorites(favorites)
                .pinned(pinned)
                .java(noteRepository.countByLanguageIgnoreCase("Java"))
                .javascript(noteRepository.countByLanguageIgnoreCase("JavaScript"))
                .typescript(noteRepository.countByLanguageIgnoreCase("TypeScript"))
                .python(noteRepository.countByLanguageIgnoreCase("Python"))
                .cpp(noteRepository.countByLanguageIgnoreCase("C++"))
                .sql(noteRepository.countByLanguageIgnoreCase("SQL"))
                .html(noteRepository.countByLanguageIgnoreCase("HTML"))
                .css(noteRepository.countByLanguageIgnoreCase("CSS"))
                .build();
    }

    // ─── Helpers ─────────────────────────────────────────────────────────────────

    private Note findNoteOrThrow(String id) {
        return noteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Note", "id", id));
    }

    private NoteResponseDTO mapToResponseDTO(Note note) {
        return NoteResponseDTO.builder()
                .id(note.getId())
                .title(note.getTitle())
                .description(note.getDescription())
                .language(note.getLanguage())
                .category(note.getCategory())
                .code(note.getCode())
                .favorite(note.isFavorite())
                .pinned(note.isPinned())
                .tags(note.getTags())
                .createdAt(note.getCreatedAt())
                .updatedAt(note.getUpdatedAt())
                .build();
    }
}
