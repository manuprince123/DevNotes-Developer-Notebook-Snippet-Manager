package com.devnotes.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.List;

@Data
public class NoteRequestDTO {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    @NotBlank(message = "Language is required")
    private String language;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Code is required")
    private String code;

    private boolean favorite;
    private boolean pinned;
    private List<String> tags;
}
