package com.devnotes.service;

import com.devnotes.dto.DashboardDTO;
import com.devnotes.dto.NoteRequestDTO;
import com.devnotes.dto.NoteResponseDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface NoteService {

    NoteResponseDTO createNote(NoteRequestDTO requestDTO);

    Page<NoteResponseDTO> getAllNotes(Pageable pageable);

    NoteResponseDTO getNoteById(String id);

    NoteResponseDTO updateNote(String id, NoteRequestDTO requestDTO);

    void deleteNote(String id);

    Page<NoteResponseDTO> searchNotes(String keyword, Pageable pageable);

    Page<NoteResponseDTO> getNotesByLanguage(String language, Pageable pageable);

    Page<NoteResponseDTO> getNotesByCategory(String category, Pageable pageable);

    NoteResponseDTO toggleFavorite(String id);

    NoteResponseDTO togglePin(String id);

    DashboardDTO getDashboardStats();
}
