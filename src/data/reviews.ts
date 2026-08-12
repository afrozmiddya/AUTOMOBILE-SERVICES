export interface ReviewData {
  id: string;
  author: string;
  rating: number;
  content: string;
  source: 'Google';
  date?: string;
}

export const reviews: ReviewData[] = [
  // [VERIFY BUSINESS DATA] - Placeholder reviews, do not publish fake reviews to production.
  // We will leave this array empty or with a clear indicator until real reviews are provided.
];
