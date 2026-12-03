import React, { useState, useEffect, useCallback, useRef } from 'react';
// @ts-ignore - Resolving TS error for missing exported members in some environments
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import { LibraryItem, TeachingItem, ActivityItem, TracerProject, PublicationItem } from '@logic/types';
import { DEMO_LIBRARY_ITEMS } from '@modules/library/useLibraryTourDemo';
import { DEMO_TEACHING_LIST } from '@modules/teaching/teachingDemoFixtures';
import { DEMO_ACTIVITY_LIST } from '@modules/activities/activitiesDemoFixtures';
import { DEMO_RESEARCH_PROJECTS } from '@modules/research/Tracer/researchDemoFixtures';
import { DEMO_PUBLICATION_LIST } from '@modules/publication/publicationDemoFixtures';
import { AccessMode } from '@logic/services/AccessService';
import Sidebar from '@ui/components/layout/Sidebar';
import Header from '@ui/components/layout/Header';
import LayoutWrapper from '@ui/components/layout/LayoutWrapper';
import DashboardMain from '@modules/dashboard/DashboardMain';
import ReloadPrompt from '@ui/components/layout/ReloadPrompt';
import PortraitOrientationGuard from '@ui/components/layout/PortraitOrientationGuard';
import AccessModeRouteGuard from '@modules/auth/AccessModeRouteGuard';

import { lazyWithRetry } from '@logic/utils/lazyWithRetry';
import {
  preloadCoreModulesOnIdle,
  routeImporters,
} from '@logic/utils/routePreloader';
import RouteErrorBoundary from '@ui/components/common/RouteErrorBoundary';
import { GuidedTourProvider } from '@logic/context/GuidedTourContext';
import GuidedTourOverlay from '@ui/components/common/GuidedTourOverlay';
import TourPromptModal from '@ui/components/common/TourPromptModal';

const LibraryMain = lazyWithRetry(routeImporters.LibraryMain);
const LibraryForm = lazyWithRetry(routeImporters.LibraryForm);
const LibraryEditForm = lazyWithRetry(routeImporters.LibraryEditForm);
const FoldersMain = lazyWithRetry(routeImporters.FoldersMain);
const AllQuestion = lazyWithRetry(routeImporters.AllQuestion);
const QuestionDetailView = lazyWithRetry(routeImporters.QuestionDetailView);
const UserProfileView = lazyWithRetry(routeImporters.UserProfileView);
const FindArticle = lazyWithRetry(routeImporters.FindArticle);
const ArchivedArticle = lazyWithRetry(routeImporters.ArchivedArticle);
const ArchivedBook = lazyWithRetry(routeImporters.ArchivedBook);
const NotebookMain = lazyWithRetry(routeImporters.NotebookMain);
const NoteEditorPage = lazyWithRetry(routeImporters.NoteEditorPage);
const AllReview = lazyWithRetry(routeImporters.AllReview);
const ReviewDetail = lazyWithRetry(routeImporters.ReviewDetail);
const ReviewProjectFormPage = lazyWithRetry(routeImporters.ReviewProjectFormPage);
const LibraryPerformancePage = lazyWithRetry(routeImporters.LibraryPerformancePage);
const ActivityMain = lazyWithRetry(routeImporters.ActivityMain);
const TeachingMain = lazyWithRetry(routeImporters.TeachingMain);
const CVMain = lazyWithRetry(routeImporters.CVMain);
const TracerMain = lazyWithRetry(routeImporters.TracerMain);
const TracerDetail = lazyWithRetry(routeImporters.TracerDetail);
const ResearchNoteEditorPage = lazyWithRetry(routeImporters.ResearchNoteEditorPage);
const ResearchReferenceNotesPage = lazyWithRetry(routeImporters.ResearchReferenceNotesPage);
const ResearchQuoteFinderPage = lazyWithRetry(routeImporters.ResearchQuoteFinderPage);
const BrainstormingMain = lazyWithRetry(routeImporters.BrainstormingMain);
const BrainstormingDetail = lazyWithRetry(routeImporters.BrainstormingDetail);
const PublicationMain = lazyWithRetry(routeImporters.PublicationMain);
const CollaborationMain = lazyWithRetry(routeImporters.CollaborationMain);
const CapacityPage = lazyWithRetry(routeImporters.CapacityPage);
const NotificationsPage = lazyWithRetry(routeImporters.NotificationsPage);
const AppTourHubPage = lazyWithRetry(routeImporters.AppTourHubPage);

import { FormPageContainer } from '@ui/components/common/FormComponents';
import { GlobalAppLoader } from '@ui/components/common/LoadingComponents';
import {
  GlobalStartupLoader,
  ModuleEntranceGate,
  getDnaGateModuleKey,
} from '@ui/components/common/loaders';
import {
  ResearchDetailSkeleton,
  ResearchNoteEditorSkeleton,
  ResearchQuoteFinderSkeleton,
  ResearchReferenceNotesSkeleton,
} from '@modules/research/Tracer/components/ResearchPageSkeletons';

const RouteSuspenseFallback: React.FC = () => {
  const { pathname } = useLocation();
  if (getDnaGateModuleKey(pathname)) {
    return <div aria-hidden="true" className="min-h-96 bg-white" />;
  }
  if (/^\/research\/[^/]+\/quotes\/find\/?$/.test(pathname)) {
    return <ResearchQuoteFinderSkeleton />;
  }
  if (/^\/research\/[^/]+\/references\/[^/]+\/?$/.test(pathname)) {
    return <ResearchReferenceNotesSkeleton />;
  }
  if (/^\/research\/[^/]+\/notes\/(?:new|[^/]+)\/?$/.test(pathname)) {
    return (
      <FormPageContainer className="pb-16">
        <ResearchNoteEditorSkeleton />
      </FormPageContainer>
    );
  }
  if (/^\/research\/(?!literature-review|tracer|brainstorming|publication)[^/]+\/?$/.test(pathname)) {
    return (
      <FormPageContainer className="pb-16">
        <ResearchDetailSkeleton />
      </FormPageContainer>
    );
  }
  return <GlobalAppLoader />;
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const LegacyParamRedirect: React.FC<{ toPrefix: string }> = ({ toPrefix }) => {
  const { id } = useParams<{ id?: string }>();
  const location = useLocation();
  const target = id ? `${toPrefix}/${id}` : toPrefix;
  return <Navigate to={target} state={location.state} replace />;
};

const LegacyWildcardRedirect: React.FC<{ toPrefix: string }> = ({ toPrefix }) => {
  const params = useParams();
  const location = useLocation();
  const rest = params['*'] || '';
  const target = rest ? `${toPrefix}/${rest}` : toPrefix;
  return <Navigate to={target} state={location.state} replace />;
};

interface XeenapsAppProps {
  isStartupComplete: boolean;
  onInitialReady: () => void;
  devUnlocked: boolean;
  accessMode: AccessMode;
}

const XeenapsApp: React.FC<XeenapsAppProps> = ({
  isStartupComplete,
  onInitialReady,
  devUnlocked,
  accessMode,
}) => {
  const [items, setItems] = useState<LibraryItem[]>(() => DEMO_LIBRARY_ITEMS);
  const [teachingItems, setTeachingItems] = useState<TeachingItem[]>(() => DEMO_TEACHING_LIST);
  const [activityItems, setActivityItems] = useState<ActivityItem[]>(() => DEMO_ACTIVITY_LIST);
  const [tracerProjects, setTracerProjects] = useState<TracerProject[]>(() => DEMO_RESEARCH_PROJECTS);
  const [publicationItems, setPublicationItems] = useState<PublicationItem[]>(() => DEMO_PUBLICATION_LIST);

  const [isLoading] = useState(false);
  const [isDashboardLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const initialReadyReportedRef = useRef(false);

  const handleRefresh = useCallback(async () => {
    setItems([...DEMO_LIBRARY_ITEMS]);
    setTeachingItems([...DEMO_TEACHING_LIST]);
    setActivityItems([...DEMO_ACTIVITY_LIST]);
    setTracerProjects([...DEMO_RESEARCH_PROJECTS]);
    setPublicationItems([...DEMO_PUBLICATION_LIST]);
  }, []);

  useEffect(() => {
    if (!initialReadyReportedRef.current) {
      initialReadyReportedRef.current = true;
      onInitialReady();
    }
  }, [onInitialReady]);

  useEffect(() => {
    if (!isStartupComplete) return;
    return preloadCoreModulesOnIdle();
  }, [isStartupComplete]);

  // --- GLOBAL OPTIMISTIC SYNC LISTENERS ---
  useEffect(() => {
    const handleLibraryUpdate = (e: any) => {
      const item = e.detail as LibraryItem;
      setItems(prev => {
        const index = prev.findIndex(i => i.id === item.id);
        return index > -1 ? prev.map(i => i.id === item.id ? item : i) : [item, ...prev];
      });
    };
    const handleLibraryBatchUpdate = (e: any) => {
      const incoming = Array.isArray(e.detail) ? (e.detail as LibraryItem[]) : [];
      if (incoming.length === 0) return;
      setItems(prev => {
        const incomingMap = new Map(incoming.map(item => [item.id, item]));
        const existingIds = new Set(prev.map(i => i.id));
        const updatedExisting = prev.map(i => incomingMap.get(i.id) || i);
        const brandNew = incoming.filter(i => !existingIds.has(i.id));
        return [...brandNew, ...updatedExisting];
      });
    };
    const handleLibraryDelete = (e: any) => {
      setItems(prev => prev.filter(i => i.id !== e.detail));
    };

    const handleTeachingUpdate = (e: any) => {
      const item = e.detail as TeachingItem;
      setTeachingItems(prev => {
        const index = prev.findIndex(i => i.id === item.id);
        return index > -1 ? prev.map(i => i.id === item.id ? item : i) : [item, ...prev];
      });
    };
    const handleTeachingDelete = (e: any) => {
      setTeachingItems(prev => prev.filter(i => i.id !== e.detail));
    };

    const handleActivityUpdate = (e: any) => {
      const item = e.detail as ActivityItem;
      setActivityItems(prev => {
        const index = prev.findIndex(i => i.id === item.id);
        return index > -1 ? prev.map(i => i.id === item.id ? item : i) : [item, ...prev];
      });
    };
    const handleActivityDelete = (e: any) => {
      setActivityItems(prev => prev.filter(i => i.id !== e.detail));
    };

    const handleTracerUpdate = (e: any) => {
      const item = e.detail as TracerProject;
      setTracerProjects(prev => {
        const index = prev.findIndex(i => i.id === item.id);
        return index > -1 ? prev.map(i => i.id === item.id ? item : i) : [item, ...prev];
      });
    };
    const handleTracerDelete = (e: any) => {
      setTracerProjects(prev => prev.filter(i => i.id !== e.detail));
    };

    const handlePublicationUpdate = (e: any) => {
      const item = e.detail as PublicationItem;
      setPublicationItems(prev => {
        const index = prev.findIndex(i => i.id === item.id);
        return index > -1 ? prev.map(i => i.id === item.id ? item : i) : [item, ...prev];
      });
    };
    const handlePublicationDelete = (e: any) => {
      setPublicationItems(prev => prev.filter(i => i.id !== e.detail));
    };

    const handleQuestionDelete = (e: any) => {
      const deletedId = e.detail;
      setTeachingItems(prev => prev.map(session => ({
        ...session,
        questionBankId: Array.isArray(session.questionBankId)
          ? session.questionBankId.filter(q => q.id !== deletedId)
          : []
      })));
    };

    window.addEventListener('xeenaps-library-updated', handleLibraryUpdate);
    window.addEventListener('xeenaps-library-batch-updated', handleLibraryBatchUpdate);
    window.addEventListener('xeenaps-library-deleted', handleLibraryDelete);
    window.addEventListener('xeenaps-teaching-updated', handleTeachingUpdate);
    window.addEventListener('xeenaps-teaching-deleted', handleTeachingDelete);
    window.addEventListener('xeenaps-activity-updated', handleActivityUpdate);
    window.addEventListener('xeenaps-activity-deleted', handleActivityDelete);
    window.addEventListener('xeenaps-tracer-updated', handleTracerUpdate);
    window.addEventListener('xeenaps-tracer-deleted', handleTracerDelete);
    window.addEventListener('xeenaps-publication-updated', handlePublicationUpdate);
    window.addEventListener('xeenaps-publication-deleted', handlePublicationDelete);
    window.addEventListener('xeenaps-question-deleted', handleQuestionDelete);

    return () => {
      window.removeEventListener('xeenaps-library-updated', handleLibraryUpdate);
      window.removeEventListener('xeenaps-library-batch-updated', handleLibraryBatchUpdate);
      window.removeEventListener('xeenaps-library-deleted', handleLibraryDelete);
      window.removeEventListener('xeenaps-teaching-updated', handleTeachingUpdate);
      window.removeEventListener('xeenaps-teaching-deleted', handleTeachingDelete);
      window.removeEventListener('xeenaps-activity-updated', handleActivityUpdate);
      window.removeEventListener('xeenaps-activity-deleted', handleActivityDelete);
      window.removeEventListener('xeenaps-tracer-updated', handleTracerUpdate);
      window.removeEventListener('xeenaps-tracer-deleted', handleTracerDelete);
      window.removeEventListener('xeenaps-publication-updated', handlePublicationUpdate);
      window.removeEventListener('xeenaps-publication-deleted', handlePublicationDelete);
      window.removeEventListener('xeenaps-question-deleted', handleQuestionDelete);
    };
  }, []);

  useEffect(() => {
    const forceCloseSidebar = () => {
      setIsMobileSidebarOpen(false);
    };

    const handleReentry = () => {
      if (document.visibilityState === 'visible') {
        forceCloseSidebar();
      }
    };

    window.addEventListener('visibilitychange', handleReentry);
    window.addEventListener('pageshow', handleReentry);
    window.addEventListener('focus', handleReentry);
    window.addEventListener('blur', forceCloseSidebar);

    return () => {
      window.removeEventListener('visibilitychange', handleReentry);
      window.removeEventListener('pageshow', handleReentry);
      window.removeEventListener('focus', handleReentry);
      window.removeEventListener('blur', forceCloseSidebar);
    };
  }, []);

  return (
    <>
      <ScrollToTop />
      <LayoutWrapper
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onRefresh={handleRefresh}
        isLoading={isLoading}
        isMobileSidebarOpen={isMobileSidebarOpen}
        setIsMobileSidebarOpen={setIsMobileSidebarOpen}
        devUnlocked={devUnlocked}
        accessMode={accessMode}
      >
        <ModuleEntranceGate>
          <RouteErrorBoundary>
            <React.Suspense fallback={<RouteSuspenseFallback />}>
              <Routes>
                <Route
                  path="/dashboard"
                  element={
                    <DashboardMain
                      libraryItems={items}
                      teachingItems={teachingItems}
                      activityItems={activityItems}
                      tracerProjects={tracerProjects}
                      publicationItems={publicationItems}
                      isLoading={isLoading || isDashboardLoading}
                      onRefresh={handleRefresh}
                    />
                  }
                />

                {/* Static App Tour entry point */}
                <Route path="/" element={<Navigate to="/app-tour" replace />} />
                <Route path="/app-tour" element={<AppTourHubPage />} />
                <Route path="/tutorial" element={<Navigate to="/app-tour" replace />} />

                {/* Library & Folders */}
                <Route path="/library" element={<LibraryMain items={items} isLoading={isLoading} onRefresh={handleRefresh} globalSearch={searchQuery} isMobileSidebarOpen={isMobileSidebarOpen} />} />
                <Route path="/library/:id/performance" element={<LibraryPerformancePage items={items} />} />
                <Route path="/library/:id/notes" element={<NotebookMain libraryItems={items} isMobileSidebarOpen={isMobileSidebarOpen} />} />
                <Route path="/library/:id/notes/new" element={<NoteEditorPage libraryItems={items} />} />
                <Route path="/library/:id/notes/:noteId" element={<NoteEditorPage libraryItems={items} />} />

                <Route path="/folders" element={<FoldersMain onRefresh={handleRefresh} globalSearch={searchQuery} isMobileSidebarOpen={isMobileSidebarOpen} />} />
                <Route path="/folders/:folderId" element={<FoldersMain onRefresh={handleRefresh} globalSearch={searchQuery} isMobileSidebarOpen={isMobileSidebarOpen} />} />
                <Route path="/favorite" element={<Navigate to="/library?favorite=1" replace />} />
                <Route path="/bookmark" element={<Navigate to="/library?bookmark=1" replace />} />

                <Route path="/notebook" element={<NotebookMain libraryItems={items} isMobileSidebarOpen={isMobileSidebarOpen} />} />
                <Route path="/notebook/new" element={<NoteEditorPage libraryItems={items} />} />
                <Route path="/notebook/:noteId" element={<NoteEditorPage libraryItems={items} />} />
                <Route path="/find-article" element={<FindArticle />} />
                <Route path="/find-literature" element={<Navigate to="/find-article" replace />} />
                <Route path="/archived-articles" element={<ArchivedArticle />} />
                <Route path="/archived-books" element={<ArchivedBook />} />

                {/* Full PRO Modules (Unlocked Directly) */}
                <Route
                  path="/brainstorming"
                  element={
                    <AccessModeRouteGuard moduleKey="brainstorming" accessMode={accessMode}>
                      <BrainstormingMain />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/brainstorming/new"
                  element={
                    <AccessModeRouteGuard moduleKey="brainstorming" accessMode={accessMode}>
                      <BrainstormingDetail libraryItems={items} />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/brainstorming/:id"
                  element={
                    <AccessModeRouteGuard moduleKey="brainstorming" accessMode={accessMode}>
                      <BrainstormingDetail libraryItems={items} />
                    </AccessModeRouteGuard>
                  }
                />

                <Route
                  path="/research"
                  element={
                    <AccessModeRouteGuard moduleKey="research" accessMode={accessMode}>
                      <TracerMain />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/research/new"
                  element={
                    <AccessModeRouteGuard moduleKey="research" accessMode={accessMode}>
                      <TracerDetail libraryItems={items} />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/research/literature-review"
                  element={
                    <AccessModeRouteGuard moduleKey="literature-review" accessMode={accessMode}>
                      <AllReview />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/research/literature-review/new"
                  element={
                    <AccessModeRouteGuard moduleKey="literature-review" accessMode={accessMode}>
                      <ReviewProjectFormPage />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/research/literature-review/:id/edit"
                  element={
                    <AccessModeRouteGuard moduleKey="literature-review" accessMode={accessMode}>
                      <ReviewProjectFormPage />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/research/literature-review/:id"
                  element={
                    <AccessModeRouteGuard moduleKey="literature-review" accessMode={accessMode}>
                      <ReviewDetail libraryItems={items} isMobileSidebarOpen={isMobileSidebarOpen} />
                    </AccessModeRouteGuard>
                  }
                />
                <Route path="/research/tracer" element={<Navigate to="/research" replace />} />
                <Route path="/research/tracer/:id" element={<LegacyParamRedirect toPrefix="/research" />} />
                <Route path="/research/brainstorming" element={<Navigate to="/brainstorming" replace />} />
                <Route path="/research/brainstorming/:id" element={<LegacyParamRedirect toPrefix="/brainstorming" />} />
                <Route path="/research/publication/*" element={<LegacyWildcardRedirect toPrefix="/publication" />} />
                <Route
                  path="/research/:id/notes/new"
                  element={
                    <AccessModeRouteGuard moduleKey="research" accessMode={accessMode}>
                      <ResearchNoteEditorPage />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/research/:id/notes/:noteId"
                  element={
                    <AccessModeRouteGuard moduleKey="research" accessMode={accessMode}>
                      <ResearchNoteEditorPage />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/research/:id/references/:refId"
                  element={
                    <AccessModeRouteGuard moduleKey="research" accessMode={accessMode}>
                      <ResearchReferenceNotesPage libraryItems={items} />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/research/:id/quotes/find"
                  element={
                    <AccessModeRouteGuard moduleKey="research" accessMode={accessMode}>
                      <ResearchQuoteFinderPage libraryItems={items} />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/research/:id"
                  element={
                    <AccessModeRouteGuard moduleKey="research" accessMode={accessMode}>
                      <TracerDetail libraryItems={items} />
                    </AccessModeRouteGuard>
                  }
                />

                <Route
                  path="/publication/*"
                  element={
                    <AccessModeRouteGuard moduleKey="publication" accessMode={accessMode}>
                      <PublicationMain />
                    </AccessModeRouteGuard>
                  }
                />

                <Route
                  path="/questions"
                  element={
                    <AccessModeRouteGuard moduleKey="question-bank" accessMode={accessMode}>
                      <AllQuestion items={items} />
                    </AccessModeRouteGuard>
                  }
                />
                <Route
                  path="/questions/:questionId"
                  element={
                    <AccessModeRouteGuard moduleKey="question-bank" accessMode={accessMode}>
                      <QuestionDetailView libraryItems={items} />
                    </AccessModeRouteGuard>
                  }
                />

                <Route
                  path="/activities/*"
                  element={
                    <AccessModeRouteGuard moduleKey="activities" accessMode={accessMode}>
                      <ActivityMain />
                    </AccessModeRouteGuard>
                  }
                />

                <Route
                  path="/teaching/*"
                  element={
                    <AccessModeRouteGuard moduleKey="teaching" accessMode={accessMode}>
                      <TeachingMain />
                    </AccessModeRouteGuard>
                  }
                />

                <Route
                  path="/cv-architect/*"
                  element={
                    <AccessModeRouteGuard moduleKey="cv-architect" accessMode={accessMode}>
                      <CVMain />
                    </AccessModeRouteGuard>
                  }
                />

                <Route path="/collaboration/*" element={<CollaborationMain />} />
                <Route path="/capacity" element={<CapacityPage />} />
                <Route path="/notifications" element={<NotificationsPage />} />
                <Route path="/add" element={<LibraryForm onComplete={() => void handleRefresh()} items={items} />} />
                <Route path="/edit/:id" element={<LibraryEditForm onComplete={() => void handleRefresh()} items={items} />} />
                <Route path="/profile" element={<UserProfileView />} />

                <Route path="*" element={<Navigate to="/app-tour" replace />} />
              </Routes>
            </React.Suspense>
          </RouteErrorBoundary>
        </ModuleEntranceGate>
      </LayoutWrapper>
    </>
  );
};

const App: React.FC = () => {
  const [isAppDataReady, setIsAppDataReady] = useState<boolean>(false);
  const [isStartupComplete, setIsStartupComplete] = useState<boolean>(false);

  const handleInitialDataReady = useCallback(() => {
    setIsAppDataReady(true);
  }, []);

  const handleStartupComplete = useCallback(() => {
    setIsStartupComplete(true);
  }, []);

  return (
    <Router>
      <ReloadPrompt isAuthenticated={false} />
      <PortraitOrientationGuard />
      <GlobalStartupLoader
        isActive={!isStartupComplete}
        isAppReady={isAppDataReady}
        minLoops={1}
        onComplete={handleStartupComplete}
      />

      <GuidedTourProvider>
        <XeenapsApp
          isStartupComplete={isStartupComplete}
          onInitialReady={handleInitialDataReady}
          devUnlocked={false}
          accessMode="pro"
        />
        {isStartupComplete && <GuidedTourOverlay />}
        {isStartupComplete && <TourPromptModal />}
      </GuidedTourProvider>
    </Router>
  );
};

export default App;
