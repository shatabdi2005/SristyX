import { useActor } from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";
import {
  RegistrationStatus,
  RegistrationType,
  type EventView,
  type RegistrationView,
  type UserView,
  type Stats,
  type CreateEventPayload,
  type CreateRegistrationPayload,
  type CreateUserPayload,
  type EventId,
  type RegistrationId,
  type UserId,
} from "../backend";

// Typed hook that returns a Backend instance
export function useBackendActor() {
  return useActor(createActor);
}

// --- Events ---

export async function listEvents(
  actor: ReturnType<typeof useBackendActor>["actor"],
  filter?: RegistrationType
): Promise<EventView[]> {
  if (!actor) return [];
  return actor.listEvents(filter ?? null);
}

export async function getEvent(
  actor: ReturnType<typeof useBackendActor>["actor"],
  id: EventId
): Promise<EventView | null> {
  if (!actor) return null;
  return actor.getEvent(id);
}

export async function createEvent(
  actor: ReturnType<typeof useBackendActor>["actor"],
  payload: CreateEventPayload
): Promise<EventView> {
  if (!actor) throw new Error("Actor not available");
  return actor.createEvent(payload);
}

// --- Users ---

export async function createUser(
  actor: ReturnType<typeof useBackendActor>["actor"],
  payload: CreateUserPayload
): Promise<UserView> {
  if (!actor) throw new Error("Actor not available");
  return actor.createUser(payload);
}

export async function getUser(
  actor: ReturnType<typeof useBackendActor>["actor"],
  id: UserId
): Promise<UserView | null> {
  if (!actor) return null;
  return actor.getUser(id);
}

// --- Registrations ---

export async function registerForEvent(
  actor: ReturnType<typeof useBackendActor>["actor"],
  payload: CreateRegistrationPayload
): Promise<RegistrationView> {
  if (!actor) throw new Error("Actor not available");
  return actor.registerForEvent(payload);
}

export async function listRegistrations(
  actor: ReturnType<typeof useBackendActor>["actor"]
): Promise<RegistrationView[]> {
  if (!actor) return [];
  return actor.listRegistrations();
}

export async function listEventRegistrations(
  actor: ReturnType<typeof useBackendActor>["actor"],
  eventId: EventId
): Promise<RegistrationView[]> {
  if (!actor) return [];
  return actor.listEventRegistrations(eventId);
}

export async function updateRegistrationStatus(
  actor: ReturnType<typeof useBackendActor>["actor"],
  id: RegistrationId,
  status: RegistrationStatus
): Promise<RegistrationView | null> {
  if (!actor) throw new Error("Actor not available");
  return actor.updateRegistrationStatus(id, status);
}

// --- Stats ---

export async function getStats(
  actor: ReturnType<typeof useBackendActor>["actor"]
): Promise<Stats | null> {
  if (!actor) return null;
  return actor.getStats();
}

// --- Seed ---

export async function initSeedData(
  actor: ReturnType<typeof useBackendActor>["actor"]
): Promise<string> {
  if (!actor) throw new Error("Actor not available");
  return actor.initSeedData();
}

// Re-export enums for convenience
export { RegistrationStatus, RegistrationType };
