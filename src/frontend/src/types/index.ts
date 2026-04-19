import {
  type CreateEventPayload,
  type CreateRegistrationPayload,
  type CreateUserPayload,
  type EventId,
  type EventView,
  type RegistrationId,
  RegistrationStatus,
  RegistrationType,
  type RegistrationView,
  type Stats,
  type UserId,
  type UserView,
} from "../backend";

// Re-export the enum types and interface types for use throughout the app
export {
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
};

// Convenience string key types (matching enum values)
export type RegistrationStatusKey = "Approved" | "Pending" | "Rejected";
export type RegistrationTypeKey = "Open" | "ApprovalBased";

export function getRegistrationStatusKey(
  status: RegistrationStatus,
): RegistrationStatusKey {
  if (status === RegistrationStatus.Approved) return "Approved";
  if (status === RegistrationStatus.Rejected) return "Rejected";
  return "Pending";
}

export function getRegistrationTypeKey(
  type: RegistrationType,
): RegistrationTypeKey {
  if (type === RegistrationType.Open) return "Open";
  return "ApprovalBased";
}

// Derived computed types
export interface EventWithSeats extends EventView {
  seatsLeft: number;
  isFull: boolean;
  registrationTypeKey: RegistrationTypeKey;
}

export function enrichEvent(event: EventView): EventWithSeats {
  const capacity = Number(event.capacity);
  const registered = Number(event.registeredCount);
  const seatsLeft = Math.max(0, capacity - registered);
  return {
    ...event,
    seatsLeft,
    isFull: seatsLeft === 0,
    registrationTypeKey: getRegistrationTypeKey(event.registrationType),
  };
}

// Multi-step registration form state
export interface RegistrationFormData {
  name: string;
  email: string;
  githubUrl: string;
  skills: string;
  bio: string;
  utrId: string;
  screenshotUrl: string;
}

export const emptyRegistrationForm: RegistrationFormData = {
  name: "",
  email: "",
  githubUrl: "",
  skills: "",
  bio: "",
  utrId: "",
  screenshotUrl: "",
};
