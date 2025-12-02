import { Timestamp } from 'firebase/firestore';

export interface MyActivity {
  id: string;
  type: '인턴' | '공모전' | '자격증' | '기타';
  title: string;
  date: string;
  description: string;
}

export interface UserProfile {
  name: string;
  email: string;
  competencies: Competency[];
  semester?: string;
  grade?: number;
  major?: string;
  completedActivities?: MyActivity[];
  likedActivityIds?: string[];
  role?: string; // "admin" 
}


export interface Competency {
  name: string;
  level: '상' | '중' | '하';
}

export type ActivityCategory = '채용' | '인턴' | '공모전' | '자격증';

export interface Activity {
  id: string;
  title: string;
  content: string;
  requiredCompetencies: string[];
  companyName: string;
  employmentType: string;
  location: string;
  applicationDeadline: Timestamp;
  createdAt: Timestamp;
  targetMajors: string[];
  category: ActivityCategory;
  applyUrl?: string; 
}

export interface ActivityWithMatchRate extends Activity {
 
  jobMatchRate: number;
  
  matchLevel: '상' | '중' | '하';
}

export interface RoadmapStep {
  semester?: string;
  grade?: number;
  title: string;
  description: string;
  recommendations: string[];
  recommendedCompetencies: string[];
}

