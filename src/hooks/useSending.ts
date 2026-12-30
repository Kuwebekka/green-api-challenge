import { useMutation } from "@tanstack/react-query";
import {
  sendMessageMutation as sendMessageMutationOptions,
  sendFileByUrlMutation as sendFileMutationOptions,
} from "@/api/generated/@tanstack/react-query.gen";
import { client } from "@/api/generated/client.gen";
import type { Fields } from "@/types/api-console";

// Requests run only on demand, without automatic retries.
const requestPolicy = { retry: false, gcTime: 0, networkMode: "always" } as const;

export function useSending() {
  const sendMessageMutation = useMutation({
    ...sendMessageMutationOptions({ client }),
    ...requestPolicy,
  });
  const sendFileMutation = useMutation({
    ...sendFileMutationOptions({ client }),
    ...requestPolicy,
  });
  return {
    sendMessage: (fields: Fields) =>
      sendMessageMutation.mutateAsync({
        path: { idInstance: fields.idInstance, apiTokenInstance: fields.apiTokenInstance },
        body: { chatId: `${fields.phone}@c.us`, message: fields.message },
      }),
    sendFileByUrl: (fields: Fields) =>
      sendFileMutation.mutateAsync({
        path: { idInstance: fields.idInstance, apiTokenInstance: fields.apiTokenInstance },
        body: {
          chatId: `${fields.phone}@c.us`,
          urlFile: fields.fileUrl,
          fileName: new URL(fields.fileUrl).pathname.split("/").pop() || "file",
        },
      }),
    reset: () => {
      sendMessageMutation.reset();
      sendFileMutation.reset();
    },
  };
}
