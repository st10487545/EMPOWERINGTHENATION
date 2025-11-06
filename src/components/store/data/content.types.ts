export type CourseCategory = 'Course (Six-Month)' | 'Course (Six-Week)';

export interface CourseItem {
  id: string;
  title: string;
  body: string;
  category: CourseCategory;
}
