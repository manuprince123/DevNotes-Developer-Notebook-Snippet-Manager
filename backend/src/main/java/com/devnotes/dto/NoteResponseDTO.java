package com.devnotes.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class NoteResponseDTO {

    private String id;
    private String title;
    private String description;
    private String language;
    private String category;
    private String code;
    private boolean favorite;
    private boolean pinned;
    private List<String> tags;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
