import { useQuery, skipToken } from "@tanstack/react-query";
import {
  getSettingsOptions,
  getStateInstanceOptions,
} from "@/api/generated/@tanstack/react-query.gen";
import { client } from "@/api/generated/client.gen";
import type { Fields } from "@/types/api-console";

// Requests run only on demand, without automatic retries.
const manualQueryPolicy = {
  enabled: false,
  retry: false,
  gcTime: 0,
  networkMode: "always",
} as const;

export function useInstance(credentials: Pick<Fields, "idInstance" | "apiTokenInstance">) {
  const requestOptions = { client, path: credentials };
  const settingsOptions = getSettingsOptions(requestOptions);
  const instanceStateOptions = getStateInstanceOptions(requestOptions);
  const settingsQuery = useQuery({
    ...settingsOptions,
    queryFn: settingsOptions.queryFn ?? skipToken,
    ...manualQueryPolicy,
  });
  const instanceStateQuery = useQuery({
    ...instanceStateOptions,
    queryFn: instanceStateOptions.queryFn ?? skipToken,
    ...manualQueryPolicy,
  });
  return {
    getSettings: async () => (await settingsQuery.refetch({ throwOnError: true })).data,
    getStateInstance: async () => (await instanceStateQuery.refetch({ throwOnError: true })).data,
  };
}
