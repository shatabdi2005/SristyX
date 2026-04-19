import List "mo:core/List";
import Types "../types/events";

module {
  public type Event = Types.Event;
  public type EventView = Types.EventView;
  public type CreateEventPayload = Types.CreateEventPayload;
  public type UpdateEventPayload = Types.UpdateEventPayload;
  public type RegistrationType = Types.RegistrationType;

  public func toView(self : Event) : EventView {
    {
      id = self.id;
      title = self.title;
      description = self.description;
      date = self.date;
      capacity = self.capacity;
      registeredCount = self.registeredCount;
      registrationType = self.registrationType;
      createdBy = self.createdBy;
      category = self.category;
    };
  };

  public func new(id : Types.EventId, createdBy : Types.UserId, payload : CreateEventPayload) : Event {
    {
      id;
      var title = payload.title;
      var description = payload.description;
      var date = payload.date;
      var capacity = payload.capacity;
      var registeredCount = 0;
      var registrationType = payload.registrationType;
      createdBy;
      var category = payload.category;
    };
  };

  public func getEvent(events : List.List<Event>, id : Types.EventId) : ?EventView {
    switch (events.find(func(e : Event) : Bool { e.id == id })) {
      case (?e) ?toView(e);
      case null null;
    };
  };

  public func listEvents(events : List.List<Event>, filterType : ?RegistrationType) : [EventView] {
    switch (filterType) {
      case null {
        events.map<Event, EventView>(func(e) { toView(e) }).toArray();
      };
      case (?ft) {
        events.filter(func(e : Event) : Bool {
          switch (e.registrationType, ft) {
            case (#Open, #Open) true;
            case (#ApprovalBased, #ApprovalBased) true;
            case _ false;
          };
        }).map<Event, EventView>(func(e) { toView(e) }).toArray();
      };
    };
  };

  public func createEvent(events : List.List<Event>, nextId : Nat, createdBy : Types.UserId, payload : CreateEventPayload) : EventView {
    let event = new(nextId, createdBy, payload);
    events.add(event);
    toView(event);
  };

  public func updateEvent(events : List.List<Event>, id : Types.EventId, payload : UpdateEventPayload) : ?EventView {
    switch (events.find(func(e : Event) : Bool { e.id == id })) {
      case (?e) {
        e.title := payload.title;
        e.description := payload.description;
        e.date := payload.date;
        e.capacity := payload.capacity;
        e.registrationType := payload.registrationType;
        e.category := payload.category;
        ?toView(e);
      };
      case null null;
    };
  };

  public func incrementRegisteredCount(events : List.List<Event>, id : Types.EventId) : () {
    switch (events.find(func(e : Event) : Bool { e.id == id })) {
      case (?e) { e.registeredCount := e.registeredCount + 1 };
      case null {};
    };
  };
};
