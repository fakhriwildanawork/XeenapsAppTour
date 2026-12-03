export interface PushNotificationStatus {
  status: 'success' | 'unconfigured' | 'error';
  needsSchemaSync: boolean;
  publicKey: string;
  vapidSource?: 'env' | 'database';
  enabled: boolean;
  preferredHour: number;
  preferredMinute: number;
  dummyMode: boolean;
  timezone: string;
  lastDispatchedDate: string;
  hasSubscription: boolean;
  subscriptionCount: number;
  hasCronSecret: boolean;
  message?: string;
}

export const isPushSupportedInBrowser = (): boolean => false;

export const isStandalonePwa = (): boolean => {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
};

export const registerPwaServiceWorker = async (): Promise<ServiceWorkerRegistration | null> => null;

export const fetchPushNotificationStatus = async (): Promise<PushNotificationStatus> => ({
  status: 'unconfigured',
  needsSchemaSync: false,
  publicKey: '',
  enabled: false,
  preferredHour: 8,
  preferredMinute: 0,
  dummyMode: true,
  timezone: 'Asia/Jakarta',
  lastDispatchedDate: '',
  hasSubscription: false,
  subscriptionCount: 0,
  hasCronSecret: false,
});

export const subscribeCurrentDeviceToPush = async (): Promise<any> => ({
  ok: false,
  message: 'Push notifications are disabled in the Static App Tour.',
});

export const unsubscribeCurrentDeviceFromPush = async (): Promise<any> => ({
  ok: true,
});

export const updatePushNotificationSettings = async (): Promise<any> => ({
  ok: false,
});

export const triggerManualPushDispatch = async (): Promise<any> => ({
  ok: false,
});

export const hasPromptedPwaPushPermission = (): boolean => true;

export const requestPwaPushPermissionOnFirstLaunch = async (): Promise<
  NotificationPermission | 'unsupported'
> => 'unsupported';

export const ensureDevicePushSubscriptionSynced = async (): Promise<boolean> => false;
