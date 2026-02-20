
export enum DocCategory {
  MANUAL = 'MANUAL',
  RIDER = 'RIDER',
}

export interface FolderData {
  id: string;
  name: string;
  category: DocCategory;
  thumbnailUrl: string;
  description?: string;
}

export interface DocumentData {
  id: string;
  folderId: string;
  title: string;
  type: 'User Manual' | 'Quick Reference Guide' | 'DMX Chart' | 'Planta' | 'Patch List' | 'Rider Técnico';
  category: DocCategory;
  manufacturer?: string;
  model?: string;
  description: string;
  updatedAt: string;
  url: string;
  thumbnailUrl: string;
  extractedText?: string;
}

export type ViewState = 'HOME' | 'GRID' | 'FOLDER_CONTENTS' | 'VIEWER';

/**
 * Interface for AI chat messages within the assistant.
 */
export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

/**
 * Interface for system notifications and toasts.
 */
export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
