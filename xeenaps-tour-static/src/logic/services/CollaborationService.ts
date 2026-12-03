import { CollaborationItem } from '@logic/types';

const DEMO_COLLABORATIONS: CollaborationItem[] = [
  {
    id: 'demo-collab-1',
    status: 'ACTIVE',
    category: 'Academic Ecosystem',
    collaboratorName: 'Xeenaps Research Collective',
    startDate: '2026-01-01',
    duration: '12 Months',
    endDate: '2026-12-31',
    title: 'Single-User BYO-Stack Research & Literature Architecture',
    campaign: 'Own Your Academic Knowledge Graph & Private Storage',
    keyword: 'Research Workspace, BYO Stack, Knowledge Base',
    images: [],
    ctaButtonString: 'Explore Xeenaps',
    ctaLink: 'https://www.xeenaps.com',
  },
];

export const fetchCollaborations = async (): Promise<CollaborationItem[]> =>
  DEMO_COLLABORATIONS;
