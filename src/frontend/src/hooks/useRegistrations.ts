import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { RegistrationStatus } from "../backend";
import type {
  CreateRegistrationPayload,
  EventId,
  RegistrationId,
} from "../backend";
import {
  getStats,
  listEventRegistrations,
  listRegistrations,
  registerForEvent,
  updateRegistrationStatus,
  useBackendActor,
} from "../services/backend";
import type { RegistrationView, Stats } from "../types";

export function useRegistrations() {
  const { actor, isFetching } = useBackendActor();

  return useQuery<RegistrationView[]>({
    queryKey: ["registrations"],
    queryFn: () => listRegistrations(actor),
    enabled: !!actor && !isFetching,
  });
}

export function useEventRegistrations(eventId: EventId | null) {
  const { actor, isFetching } = useBackendActor();

  return useQuery<RegistrationView[]>({
    queryKey: ["registrations", "event", eventId?.toString()],
    queryFn: async () => {
      if (!eventId) return [];
      return listEventRegistrations(actor, eventId);
    },
    enabled: !!actor && !isFetching && eventId !== null,
  });
}

export function useStats() {
  const { actor, isFetching } = useBackendActor();

  return useQuery<Stats | null>({
    queryKey: ["stats"],
    queryFn: () => getStats(actor),
    enabled: !!actor && !isFetching,
  });
}

export function useRegisterForEvent() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateRegistrationPayload) =>
      registerForEvent(actor, payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["registrations"] });
      queryClient.invalidateQueries({
        queryKey: ["registrations", "event", variables.eventId.toString()],
      });
      queryClient.invalidateQueries({ queryKey: ["events"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

export function useUpdateRegistrationStatus() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: RegistrationId;
      status: RegistrationStatus;
    }) => updateRegistrationStatus(actor, id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["registrations"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

// Re-export for convenience
export { RegistrationStatus };
