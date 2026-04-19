import List "mo:core/List";
import Types "../types/registrations";

module {
  public type Registration = Types.Registration;
  public type RegistrationView = Types.RegistrationView;
  public type CreateRegistrationPayload = Types.CreateRegistrationPayload;
  public type RegistrationStatus = Types.RegistrationStatus;
  public type Stats = Types.Stats;

  public func toView(self : Registration) : RegistrationView {
    {
      id = self.id;
      userId = self.userId;
      eventId = self.eventId;
      status = self.status;
      name = self.name;
      email = self.email;
      githubUrl = self.githubUrl;
      skills = self.skills;
      bio = self.bio;
      utrId = self.utrId;
      screenshotUrl = self.screenshotUrl;
      timestamp = self.timestamp;
    };
  };

  public func getRegistration(registrations : List.List<Registration>, id : Types.RegistrationId) : ?RegistrationView {
    switch (registrations.find(func(r : Registration) : Bool { r.id == id })) {
      case (?r) ?toView(r);
      case null null;
    };
  };

  public func listRegistrations(registrations : List.List<Registration>) : [RegistrationView] {
    registrations.map<Registration, RegistrationView>(func(r) { toView(r) }).toArray();
  };

  public func listEventRegistrations(registrations : List.List<Registration>, eventId : Types.EventId) : [RegistrationView] {
    registrations.filter(func(r : Registration) : Bool { r.eventId == eventId })
      .map<Registration, RegistrationView>(func(r) { toView(r) })
      .toArray();
  };

  public func isDuplicate(registrations : List.List<Registration>, userId : Types.UserId, eventId : Types.EventId) : Bool {
    switch (registrations.find(func(r : Registration) : Bool { r.userId == userId and r.eventId == eventId })) {
      case (?_) true;
      case null false;
    };
  };

  public func registerForEvent(
    registrations : List.List<Registration>,
    nextId : Nat,
    userId : Types.UserId,
    payload : CreateRegistrationPayload,
    isOpen : Bool,
    timestamp : Types.Timestamp,
  ) : RegistrationView {
    let status : RegistrationStatus = if (isOpen) #Approved else #Pending;
    let reg : Registration = {
      id = nextId;
      userId;
      eventId = payload.eventId;
      var status;
      name = payload.name;
      email = payload.email;
      githubUrl = payload.githubUrl;
      skills = payload.skills;
      bio = payload.bio;
      utrId = payload.utrId;
      screenshotUrl = payload.screenshotUrl;
      timestamp;
    };
    registrations.add(reg);
    toView(reg);
  };

  public func updateRegistrationStatus(
    registrations : List.List<Registration>,
    id : Types.RegistrationId,
    newStatus : RegistrationStatus,
  ) : ?RegistrationView {
    switch (registrations.find(func(r : Registration) : Bool { r.id == id })) {
      case (?r) {
        r.status := newStatus;
        ?toView(r);
      };
      case null null;
    };
  };

  public func getStats(registrations : List.List<Registration>, totalEvents : Nat) : Stats {
    var approved = 0;
    var pending = 0;
    var rejected = 0;
    registrations.forEach(func(r : Registration) {
      switch (r.status) {
        case (#Approved) { approved += 1 };
        case (#Pending) { pending += 1 };
        case (#Rejected) { rejected += 1 };
      };
    });
    {
      totalEvents;
      totalRegistrations = approved + pending + rejected;
      approvedCount = approved;
      pendingCount = pending;
      rejectedCount = rejected;
    };
  };
};
