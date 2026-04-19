import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface RegistrationView {
    id: RegistrationId;
    bio: string;
    status: RegistrationStatus;
    eventId: EventId;
    userId: UserId;
    name: string;
    screenshotUrl: string;
    githubUrl: string;
    email: string;
    timestamp: Timestamp;
    utrId: string;
    skills: string;
}
export type Timestamp = bigint;
export interface EventView {
    id: EventId;
    title: string;
    registeredCount: bigint;
    date: string;
    createdBy: UserId;
    description: string;
    category: string;
    capacity: bigint;
    registrationType: RegistrationType;
}
export type EventId = bigint;
export interface UserView {
    id: UserId;
    bio: string;
    name: string;
    role: UserRole;
    portfolioUrl: string;
    skills: Array<string>;
}
export interface Stats {
    pendingCount: bigint;
    approvedCount: bigint;
    totalEvents: bigint;
    rejectedCount: bigint;
    totalRegistrations: bigint;
}
export type RegistrationId = bigint;
export interface CreateUserPayload {
    bio: string;
    name: string;
    role: UserRole;
    portfolioUrl: string;
    skills: Array<string>;
}
export interface CreateRegistrationPayload {
    bio: string;
    eventId: EventId;
    name: string;
    screenshotUrl: string;
    githubUrl: string;
    email: string;
    utrId: string;
    skills: string;
}
export type UserId = Principal;
export interface CreateEventPayload {
    title: string;
    date: string;
    description: string;
    category: string;
    capacity: bigint;
    registrationType: RegistrationType;
}
export interface UpdateEventPayload {
    title: string;
    date: string;
    description: string;
    category: string;
    capacity: bigint;
    registrationType: RegistrationType;
}
export enum RegistrationStatus {
    Approved = "Approved",
    Rejected = "Rejected",
    Pending = "Pending"
}
export enum RegistrationType {
    Open = "Open",
    ApprovalBased = "ApprovalBased"
}
export enum UserRole {
    Participant = "Participant",
    Organizer = "Organizer",
    Judge = "Judge"
}
export interface backendInterface {
    createEvent(payload: CreateEventPayload): Promise<EventView>;
    createUser(payload: CreateUserPayload): Promise<UserView>;
    getEvent(id: EventId): Promise<EventView | null>;
    getRegistration(id: RegistrationId): Promise<RegistrationView | null>;
    getStats(): Promise<Stats>;
    getUser(id: UserId): Promise<UserView | null>;
    initSeedData(): Promise<string>;
    listEventRegistrations(eventId: EventId): Promise<Array<RegistrationView>>;
    listEvents(filterType: RegistrationType | null): Promise<Array<EventView>>;
    listRegistrations(): Promise<Array<RegistrationView>>;
    listUsers(): Promise<Array<UserView>>;
    registerForEvent(payload: CreateRegistrationPayload): Promise<RegistrationView>;
    updateEvent(id: EventId, payload: UpdateEventPayload): Promise<EventView | null>;
    updateRegistrationStatus(id: RegistrationId, newStatus: RegistrationStatus): Promise<RegistrationView | null>;
}
