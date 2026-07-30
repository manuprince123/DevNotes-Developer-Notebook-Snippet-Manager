import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import CodeEditor from './CodeEditor';
import TagChips from './TagChips';
import { LANGUAGES, CATEGORIES } from '../types/note';
import type { NoteRequest } from '../types/note';
import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';

const noteSchema = z.object({
  title:       z.string().min(1, 'Title is required').max(150),
  description: z.string().min(1, 'Description is required').max(1000),
  language:    z.string().min(1, 'Language is required'),
  category:    z.string().min(1, 'Category is required'),
  code:        z.string().min(1, 'Code is required'),
  favorite:    z.boolean().optional(),
  pinned:      z.boolean().optional(),
  tags:        z.array(z.string()).optional(),
});

type NoteFormData = z.infer<typeof noteSchema>;

interface NoteFormProps {
  defaultValues?: Partial<NoteRequest>;
  onSubmit: (data: NoteRequest) => Promise<void>;
  isLoading?: boolean;
  submitLabel?: string;
}

const NoteForm: React.FC<NoteFormProps> = ({
  defaultValues,
  onSubmit,
  isLoading = false,
  submitLabel = 'Save Note',
}) => {
  const [tagInput, setTagInput] = useState('');

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<NoteFormData>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title:       defaultValues?.title       || '',
      description: defaultValues?.description || '',
      language:    defaultValues?.language    || '',
      category:    defaultValues?.category    || '',
      code:        defaultValues?.code        || '',
      favorite:    defaultValues?.favorite    || false,
      pinned:      defaultValues?.pinned      || false,
      tags:        defaultValues?.tags        || [],
    },
  });

  const tags    = watch('tags') || [];
  const language = watch('language');

  const addTag = () => {
    const tag = tagInput.trim().toLowerCase().replace(/\s+/g, '-');
    if (tag && !tags.includes(tag)) {
      setValue('tags', [...tags, tag]);
    }
    setTagInput('');
  };

  const removeTag = (tag: string) => {
    setValue('tags', tags.filter((t) => t !== tag));
  };

  const handleFormSubmit = async (data: NoteFormData) => {
    await onSubmit(data as NoteRequest);
  };

  const inputClass = (hasError?: boolean) =>
    `w-full px-4 py-2.5 rounded-xl text-sm transition-all duration-200 outline-none
     bg-white dark:bg-dark-surface border
     text-gray-900 dark:text-gray-100 placeholder-gray-400
     focus:ring-1 focus:ring-primary-500 focus:border-primary-500
     ${hasError
       ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
       : 'border-gray-200 dark:border-dark-border'
     }`;

  const labelClass = 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5';
  const errorClass = 'text-red-500 text-xs mt-1';

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Title */}
      <div>
        <label htmlFor="note-title" className={labelClass}>Title <span className="text-red-500">*</span></label>
        <input
          id="note-title"
          type="text"
          placeholder="e.g., Binary Search Algorithm"
          className={inputClass(!!errors.title)}
          {...register('title')}
        />
        {errors.title && <p className={errorClass}>{errors.title.message}</p>}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="note-description" className={labelClass}>Description <span className="text-red-500">*</span></label>
        <textarea
          id="note-description"
          rows={3}
          placeholder="Brief description of the code snippet..."
          className={`${inputClass(!!errors.description)} resize-none`}
          {...register('description')}
        />
        {errors.description && <p className={errorClass}>{errors.description.message}</p>}
      </div>

      {/* Language + Category */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="note-language" className={labelClass}>Language <span className="text-red-500">*</span></label>
          <select id="note-language" className={inputClass(!!errors.language)} {...register('language')}>
            <option value="">Select language</option>
            {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          {errors.language && <p className={errorClass}>{errors.language.message}</p>}
        </div>
        <div>
          <label htmlFor="note-category" className={labelClass}>Category <span className="text-red-500">*</span></label>
          <select id="note-category" className={inputClass(!!errors.category)} {...register('category')}>
            <option value="">Select category</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <p className={errorClass}>{errors.category.message}</p>}
        </div>
      </div>

      {/* Code Editor */}
      <div>
        <label className={labelClass}>Code <span className="text-red-500">*</span></label>
        <Controller
          name="code"
          control={control}
          render={({ field }) => (
            <CodeEditor
              value={field.value}
              onChange={field.onChange}
              language={language}
              error={errors.code?.message}
            />
          )}
        />
      </div>

      {/* Tags */}
      <div>
        <label className={labelClass}>Tags (optional)</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
            placeholder="Add a tag and press Enter"
            className={`${inputClass()} flex-1`}
          />
          <button
            type="button"
            onClick={addTag}
            className="px-3 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm
                       flex items-center gap-1 transition-colors"
          >
            <FiPlus className="w-4 h-4" />
          </button>
        </div>
        {tags.length > 0 && (
          <div className="mt-3">
            <TagChips tags={tags} removable onRemove={removeTag} />
          </div>
        )}
      </div>

      {/* Favorite + Pinned */}
      <div className="flex gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 rounded accent-primary-600" {...register('favorite')} />
          <span className="text-sm text-gray-700 dark:text-gray-300">Mark as Favorite</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" className="w-4 h-4 rounded accent-primary-600" {...register('pinned')} />
          <span className="text-sm text-gray-700 dark:text-gray-300">Pin Note</span>
        </label>
      </div>

      {/* Submit */}
      <div className="pt-2">
        <button
          id="note-submit-btn"
          type="submit"
          disabled={isLoading}
          className="w-full sm:w-auto px-8 py-3 rounded-xl font-medium text-sm
                     bg-primary-600 hover:bg-primary-700 text-white
                     shadow-glow-sm hover:shadow-glow
                     transition-all duration-200 disabled:opacity-60
                     flex items-center justify-center gap-2"
        >
          {isLoading && (
            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          )}
          {isLoading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default NoteForm;
