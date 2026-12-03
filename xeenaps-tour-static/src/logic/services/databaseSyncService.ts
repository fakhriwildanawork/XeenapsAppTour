import { DbArchitectureMode } from '../libs/researchDbClient';

export type DbSyncTarget = 'primary' | 'secondary' | 'all';

export interface DbSyncColumnMissing {
  name: string;
  definition: string;
}

export interface DbSyncTableStatus {
  tableName: string;
  sourceFiles: string[];
  existsInDb: boolean;
  status: 'SYNCED' | 'MISSING_TABLE' | 'NEEDS_MIGRATION';
  rowCount: number;
  expectedColumnsCount: number;
  liveColumnsCount: number;
  missingColumns: DbSyncColumnMissing[];
  extraColumns: string[];
}

export interface DbSyncUnmanagedTable {
  tableName: string;
  rowCount: number;
}

export interface DbSyncCapabilities {
  target?: DbSyncTarget;
  supabaseUrlDetected: boolean;
  projectRef: string;
  envHasAccessToken: boolean;
  envHasDatabaseUrl: boolean;
  canExecute: boolean;
  managedFilesCount: number;
  managedTablesCount: number;
}

export interface DbSyncResponse {
  status: 'success' | 'partial' | 'unconfigured' | 'error';
  mode?: 'management_api' | 'postgres_uri';
  message?: string;
  capabilities: DbSyncCapabilities;
  tables: DbSyncTableStatus[];
  unmanagedTables?: DbSyncUnmanagedTable[];
  logs?: string[];
  warnings?: string[];
  syncedAt?: string;
}

export interface DbSyncCredentials {
  projectRef: string;
  accessToken: string;
  databaseUrl: string;
}

export interface DbArchitectureStatus {
  dbMode: DbArchitectureMode;
  hasNeonUri: boolean;
  envHasNeonUrl: boolean;
  neonHostMasked: string;
  lastMigratedAt: string;
}

export interface NeonConnectionTestResult {
  status: 'success' | 'error';
  latencyMs?: number;
  hostMasked?: string;
  dbBytes?: number;
  tablesCount?: number;
  message: string;
}

export interface MigrationTableResult {
  tableName: string;
  sourceCount: number;
  migratedCount: number;
  targetCount: number;
  verified: boolean;
}

export interface DbMigrationResponse {
  status: 'success' | 'partial' | 'error';
  allVerified?: boolean;
  results?: MigrationTableResult[];
  migratedAt?: string;
  message?: string;
}

export const getSavedDbSyncCredentials = (): DbSyncCredentials => ({
  projectRef: '',
  accessToken: '',
  databaseUrl: '',
});

export const saveDbSyncCredentials = (_creds: DbSyncCredentials): void => {};

export const clearSavedDbSyncCredentials = (): void => {};

export const inspectDatabaseSchema = async (): Promise<DbSyncResponse> => ({
  status: 'unconfigured',
  capabilities: {
    supabaseUrlDetected: false,
    projectRef: '',
    envHasAccessToken: false,
    envHasDatabaseUrl: false,
    canExecute: false,
    managedFilesCount: 0,
    managedTablesCount: 0,
  },
  tables: [],
});

export const runDatabaseSync = async (): Promise<DbSyncResponse> =>
  inspectDatabaseSchema();

export const fetchDbArchitectureStatus = async (): Promise<DbArchitectureStatus> => ({
  dbMode: 'single',
  hasNeonUri: false,
  envHasNeonUrl: false,
  neonHostMasked: '',
  lastMigratedAt: '',
});

export const testNeonConnection = async (): Promise<NeonConnectionTestResult> => ({
  status: 'error',
  message: 'Disabled in Static App Tour.',
});

export const saveDbArchitectureConfig = async (): Promise<DbArchitectureStatus> =>
  fetchDbArchitectureStatus();

export const inspectResearchMigrationStatus = async (): Promise<DbMigrationResponse> => ({
  status: 'error',
  message: 'Disabled in Static App Tour.',
});

export const executeResearchDataMigration = async (): Promise<DbMigrationResponse> => ({
  status: 'error',
  message: 'Disabled in Static App Tour.',
});
