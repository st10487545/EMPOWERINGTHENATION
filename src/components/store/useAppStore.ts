import { create } from 'zustand';
import content from './data/content.json';
import { CourseItem } from './data/content.types';

interface AppState {
  items: CourseItem[];
}

export const useAppStore = create<AppState>(() => ({
  items: content.items as CourseItem[],
}));
export const selectAllItems = (state: AppState) => state.items;