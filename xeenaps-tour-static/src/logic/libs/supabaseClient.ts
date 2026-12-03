export interface SupabaseClientStub {
  from: (table: string) => any;
  rpc: (fn: string, params?: Record<string, any>) => any;
  storage: {
    listBuckets: () => Promise<{ data: any[] | null; error: any }>;
  };
}

export const getSupabase = (): SupabaseClientStub | null => {
  return null;
};
