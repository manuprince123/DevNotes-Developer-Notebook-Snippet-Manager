package com.devnotes.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardDTO {

    private long totalNotes;
    private long favorites;
    private long pinned;
    private long java;
    private long javascript;
    private long typescript;
    private long python;
    private long cpp;
    private long sql;
    private long html;
    private long css;
}
