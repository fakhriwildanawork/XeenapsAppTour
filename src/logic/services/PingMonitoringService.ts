import { PingMonitoringItem } from '@logic/types';

export const executePingHeartbeat = async (
  _source: string = 'CLIENT_HEARTBEAT',
  _metadata: Record<string, any> = {}
): Promise<{ success: boolean; responseTimeMs: number; error?: any }> => ({
  success: true,
  responseTimeMs: 0,
});

export const getLatestPingStatus = async (): Promise<PingMonitoringItem | null> => null;
