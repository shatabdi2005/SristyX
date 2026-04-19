import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import RegTypes "../types/registrations";
import EventTypes "../types/events";
import RegLib "../lib/registrations";
import EventLib "../lib/events";

mixin (
  registrations : List.List<RegLib.Registration>,
  events : List.List<EventLib.Event>,
  counters : Common.Counters,
) {
  public shared ({ caller }) func registerForEvent(payload : RegLib.CreateRegistrationPayload) : async RegLib.RegistrationView {
    // Check duplicate
    if (RegLib.isDuplicate(registrations, caller, payload.eventId)) {
      Runtime.trap("Already registered for this event");
    };

    // Find event and check capacity
    switch (EventLib.getEvent(events, payload.eventId)) {
      case null { Runtime.trap("Event not found") };
      case (?ev) {
        if (ev.registeredCount >= ev.capacity) {
          Runtime.trap("Event is at full capacity");
        };
        let isOpen = switch (ev.registrationType) {
          case (#Open) true;
          case (#ApprovalBased) false;
        };
        let view = RegLib.registerForEvent(
          registrations,
          counters.nextRegistrationId,
          caller,
          payload,
          isOpen,
          Time.now(),
        );
        counters.nextRegistrationId += 1;
        EventLib.incrementRegisteredCount(events, payload.eventId);
        view;
      };
    };
  };

  public query func getRegistration(id : RegTypes.RegistrationId) : async ?RegLib.RegistrationView {
    RegLib.getRegistration(registrations, id);
  };

  public query func listRegistrations() : async [RegLib.RegistrationView] {
    RegLib.listRegistrations(registrations);
  };

  public query func listEventRegistrations(eventId : RegTypes.EventId) : async [RegLib.RegistrationView] {
    RegLib.listEventRegistrations(registrations, eventId);
  };

  public shared ({ caller }) func updateRegistrationStatus(id : RegTypes.RegistrationId, newStatus : RegLib.RegistrationStatus) : async ?RegLib.RegistrationView {
    RegLib.updateRegistrationStatus(registrations, id, newStatus);
  };

  public query func getStats() : async RegLib.Stats {
    let totalEvents = events.size();
    RegLib.getStats(registrations, totalEvents);
  };
};
