import {
  DEFAULT_STORAGE_THRESHOLDS,
  normalizeStorageThresholds,
  setCachedStorageThresholds,
  StorageThresholdConfig,
} from './storageQuotaService';
import { showXeenapsToast } from '@logic/utils/toastUtils';

export type SessionRole = 'user' | 'developer';
export type AccessMode = 'basic' | 'plus' | 'pro';

export interface SessionStatus {
  authenticated: boolean;
  role: SessionRole | null;
  devUnlocked: boolean;
  devExpiresAt: number | null;
  accessMode: AccessMode;
  storageThresholds?: StorageThresholdConfig;
}

const STATIC_SESSION_STATUS: SessionStatus = {
  authenticated: true,
  role: 'user',
  devUnlocked: false,
  devExpiresAt: null,
  accessMode: 'pro',
  storageThresholds: { ...DEFAULT_STORAGE_THRESHOLDS },
};

let currentSessionStatus: SessionStatus = { ...STATIC_SESSION_STATUS };

export const getSessionToken = (): string => '';

export const getCurrentSessionStatus = (): SessionStatus => currentSessionStatus;

export const getAuthHeaders = (): Record<string, string> => ({});

export const verifyAccessPassword = async (_password: string): Promise<boolean> => true;

export const checkServerSessionStatus = async (): Promise<SessionStatus> => {
  return currentSessionStatus;
};

export const checkServerSession = async (): Promise<boolean> => true;

export const verifyDeveloperCode = async (
  _code: string
): Promise<{ ok: boolean; message?: string; status?: SessionStatus }> => ({
  ok: false,
  message: 'Developer settings are disabled in the Static App Tour edition.',
});

export const getPasswordStatus = async (): Promise<{
  hasCustomPassword: boolean;
  isUsingEnvDefault: boolean;
  envConfigured: boolean;
  accessMode: AccessMode;
  storageThresholds?: StorageThresholdConfig;
} | null> => ({
  hasCustomPassword: false,
  isUsingEnvDefault: false,
  envConfigured: false,
  accessMode: 'pro',
  storageThresholds: currentSessionStatus.storageThresholds,
});

export const setServerAccessMode = async (
  mode: AccessMode
): Promise<{ ok: boolean; accessMode?: AccessMode; message: string }> => {
  currentSessionStatus = { ...currentSessionStatus, accessMode: mode };
  return {
    ok: true,
    accessMode: mode,
    message: 'Static App Tour always runs with Full PRO access.',
  };
};

export const setServerStorageThresholds = async (
  thresholds: StorageThresholdConfig
): Promise<{ ok: boolean; thresholds?: StorageThresholdConfig; message: string }> => {
  const resolved = setCachedStorageThresholds(normalizeStorageThresholds(thresholds), true);
  currentSessionStatus = { ...currentSessionStatus, storageThresholds: resolved };
  return {
    ok: true,
    thresholds: resolved,
    message: 'Demo thresholds updated locally.',
  };
};

export const changeUserPassword = async (
  _oldPassword: string,
  _newPassword: string
): Promise<{ ok: boolean; message: string }> => ({
  ok: false,
  message: 'Password management is disabled in the Static App Tour edition.',
});

export const devResetUserPassword = async (_payload: {
  newPassword?: string;
  resetToEnvDefault?: boolean;
}): Promise<{ ok: boolean; message: string }> => ({
  ok: false,
  message: 'Password reset is disabled in the Static App Tour edition.',
});

export const logoutSession = async (): Promise<void> => {
  showXeenapsToast('info', 'Static App Tour runs without login — no active account session to sign out from.');
};
