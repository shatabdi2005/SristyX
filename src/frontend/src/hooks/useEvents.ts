import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CreateEventPayload } from "../backend";
import { RegistrationType } from "../backend";
import {
  createEvent,
  getEvent,
  initSeedData,
  listEvents,
  useBackendActor,
} from "../services/backend";
import { enrichEvent } from "../types";
import type { EventId, EventWithSeats } from "../types";

export function useEvents(filter?: RegistrationType) {
  const { actor, isFetching } = useBackendActor();

  return useQuery<EventWithSeats[]>({
    queryKey: ["events", filter ?? "all"],
    queryFn: async () => {
      const events = await listEvents(actor, filter);
      return events.map(enrichEvent);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useEvent(id: EventId | null) {
  const { actor, isFetching } = useBackendActor();

  return useQuery({
    queryKey: ["event", id?.toString()],
    queryFn: async () => {
      if (!id) return null;
      const event = await getEvent(actor, id);
      return event ? enrichEvent(event) : null;
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateEvent() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateEventPayload) => createEvent(actor, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export function useInitSeedData() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => initSeedData(actor),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
      queryClient.invalidateQueries({ queryKey: ["registrations"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

// Re-export RegistrationType for convenience in pages
export { RegistrationType };
