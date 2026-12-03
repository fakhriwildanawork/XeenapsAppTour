export type DbArchitectureMode = 'single' | 'dual';

export const getCachedResearchDbMode = (): DbArchitectureMode => 'single';

export const setCachedResearchDbMode = (_mode: DbArchitectureMode): void => {
  // No-op in static tour build
};

export const hydrateResearchDbMode = async (): Promise<DbArchitectureMode> => 'single';

export const getResearchDbClient = (): any => null;
