import React from 'react';
import { AccessMode } from '@logic/services/AccessService';
import { GatedModuleKey } from '@logic/utils/accessModeUtils';

interface AccessModeRouteGuardProps {
  moduleKey: GatedModuleKey;
  accessMode: AccessMode;
  children: React.ReactNode;
}

/**
 * Static App Tour edition runs exclusively in Full PRO mode,
 * unlocking every module directly without tier gating or upgrade walls.
 */
export const AccessModeRouteGuard: React.FC<AccessModeRouteGuardProps> = ({
  children,
}) => {
  return <>{children}</>;
};

export default AccessModeRouteGuard;
