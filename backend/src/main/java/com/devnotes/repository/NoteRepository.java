package com.devnotes.repository;

import com.devnotes.model.Note;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NoteRepository extends MongoRepository<Note, String> {

    Page<Note> findByLanguage(String language, Pageable pageable);

    Page<Note> findByCategory(String category, Pageable pageable);

    Page<Note> findByFavoriteTrue(Pageable pageable);

    Page<Note> findByPinnedTrue(Pageable pageable);

    Page<Note> findByTitleContainingIgnoreCase(String title, Pageable pageable);

    List<Note> findByFavoriteTrue();

    List<Note> findByPinnedTrue();

    long countByLanguageIgnoreCase(String language);

    long countByFavoriteTrue();

    long countByPinnedTrue();

    /**
     * Full-text search across title, description, code, and tags.
     */
    @Query("{ '$or': [ " +
           "  { 'title':       { '$regex': ?0, '$options': 'i' } }, " +
           "  { 'description': { '$regex': ?0, '$options': 'i' } }, " +
           "  { 'code':        { '$regex': ?0, '$options': 'i' } }, " +
           "  { 'tags':        { '$regex': ?0, '$options': 'i' } }  " +
           "] }")
    Page<Note> searchNotes(String keyword, Pageable pageable);
}
