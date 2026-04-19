import List "mo:core/List";
import Common "../types/common";
import EventTypes "../types/events";
import EventLib "../lib/events";

mixin (
  events : List.List<EventLib.Event>,
  counters : Common.Counters,
) {
  public shared ({ caller }) func createEvent(payload : EventLib.CreateEventPayload) : async EventLib.EventView {
    let view = EventLib.createEvent(events, counters.nextEventId, caller, payload);
    counters.nextEventId += 1;
    view;
  };

  public query func getEvent(id : EventTypes.EventId) : async ?EventLib.EventView {
    EventLib.getEvent(events, id);
  };

  public query func listEvents(filterType : ?EventLib.RegistrationType) : async [EventLib.EventView] {
    EventLib.listEvents(events, filterType);
  };

  public shared ({ caller }) func updateEvent(id : EventTypes.EventId, payload : EventLib.UpdateEventPayload) : async ?EventLib.EventView {
    EventLib.updateEvent(events, id, payload);
  };
};
